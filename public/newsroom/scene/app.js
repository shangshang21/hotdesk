var Eh=0,xc=1,Th=2;var Ur=1,Ah=2,js=3,Ki=0,rn=1,ge=2,_s=0,Qs=1,vc=2,_c=3,yc=4,Rh=5;var ys=100,Ch=101,Ph=102,Ih=103,Lh=104,Dh=200,Nh=201,Fh=202,Uh=203,Mc=204,Sc=205,Oh=206,Bh=207,zh=208,kh=209,Hh=210,Gh=211,Vh=212,Wh=213,Xh=214,Bo=0,zo=1,ko=2,Gs=3,Ho=4,Go=5,Vo=6,Wo=7,bc=0,qh=1,Yh=2,vi=0,wc=1,Ec=2,Tc=3,Ac=4,Rc=5,Cc=6,Pc=7;var Ic=300,Fi=301,Ji=302,Or=303,Br=304,Vs=1e3,di=1001,Xo=1002,Re=1003,pa=1004;var Lc=1005;var sn=1006,Zh=1007;var Ue=1008;var kn=1009,Dc=1010,Nc=1011,tr=1012,ma=1013,Hn=1014,Yn=1015,oi=1016,ga=1017,xa=1018,Ms=1020,Fc=35902,Uc=35899,Oc=1021,Bc=1022,Gn=1023,pi=1026,_i=1027,zc=1028,va=1029,ji=1030,_a=1031;var ya=1033,zr=33776,kr=33777,Hr=33778,Gr=33779,Ma=35840,Sa=35841,ba=35842,wa=35843,Ea=36196,Ta=37492,Aa=37496,Ra=37488,Ca=37489,Vr=37490,Pa=37491,Ia=37808,La=37809,Da=37810,Na=37811,Fa=37812,Ua=37813,Oa=37814,Ba=37815,za=37816,ka=37817,Ha=37818,Ga=37819,Va=37820,Wa=37821,Xa=36492,qa=36494,Ya=36495,Za=36283,$a=36284,Wr=36285,Ka=36286;var _r=2300,qo=2301,Uo=2302,uc=2303,hc=2400,dc=2401,fc=2402;var $h=3200;var kc=0,Kh=1,De="",Fn="srgb",gs="srgb-linear",yr="linear",me="srgb";var Oo=7680;var Jh=519,jh=512,Qh=513,td=514,Hc=515,ed=516,nd=517,Gc=518,Vc=519,Wc=35044,Ja=35048;var Xc="300 es",qn=2e3,Mr=2001;function ap(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var lp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(lp.Float16Array=Float16Array);function cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function id(){let i=Sr("canvas");return i.style.display="block",i}var ju={},Ws=null;function br(...i){let t="THREE."+i.shift();Ws?Ws("log",t,...i):console.log(t,...i)}function sd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ht(...i){i=sd(i);let t="THREE."+i.shift();if(Ws)Ws("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Bt(...i){i=sd(i);let t="THREE."+i.shift();if(Ws)Ws("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function fi(...i){let t=i.join(" ");t in ju||(ju[t]=!0,Ht(...i))}function rd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var od={[Bo]:Bo,[ko]:Vo,[Ho]:Ho,[Gs]:Go,[zo]:zo,[Vo]:ko,[Wo]:Wo,[Go]:Gs},mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hl=Math.PI/180,Yo=180/Math.PI;function Ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function up(i,t){return(i%t+t)%t}function Gl(i,t,e){return(1-e)*i+e*t}function ja(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Qa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ad(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Qa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ld(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Qa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Kc=class Kc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Kc.prototype.isVector2=!0;var Xt=Kc,gi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let u=n[s+0],l=n[s+1],c=n[s+2],m=n[s+3],h=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(m!==x||u!==h||l!==f||c!==g){let p=u*h+l*f+c*g+m*x;p<0&&(h=-h,f=-f,g=-g,x=-x,p=-p);let d=1-a;if(p<.9995){let _=Math.acos(p),b=Math.sin(_);d=Math.sin(d*_)/b,a=Math.sin(a*_)/b,u=u*d+h*a,l=l*d+f*a,c=c*d+g*a,m=m*d+x*a}else{u=u*d+h*a,l=l*d+f*a,c=c*d+g*a,m=m*d+x*a;let _=1/Math.sqrt(u*u+l*l+c*c+m*m);u*=_,l*=_,c*=_,m*=_}}t[e]=u,t[e+1]=l,t[e+2]=c,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],u=n[s+1],l=n[s+2],c=n[s+3],m=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+c*m+u*f-l*h,t[e+1]=u*g+c*h+l*m-a*f,t[e+2]=l*g+c*f+a*h-u*m,t[e+3]=c*g-a*m-u*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,u=Math.sin,l=a(n/2),c=a(s/2),m=a(r/2),h=u(n/2),f=u(s/2),g=u(r/2);switch(o){case"XYZ":this._x=h*c*m+l*f*g,this._y=l*f*m-h*c*g,this._z=l*c*g+h*f*m,this._w=l*c*m-h*f*g;break;case"YXZ":this._x=h*c*m+l*f*g,this._y=l*f*m-h*c*g,this._z=l*c*g-h*f*m,this._w=l*c*m+h*f*g;break;case"ZXY":this._x=h*c*m-l*f*g,this._y=l*f*m+h*c*g,this._z=l*c*g+h*f*m,this._w=l*c*m-h*f*g;break;case"ZYX":this._x=h*c*m-l*f*g,this._y=l*f*m+h*c*g,this._z=l*c*g-h*f*m,this._w=l*c*m+h*f*g;break;case"YZX":this._x=h*c*m+l*f*g,this._y=l*f*m+h*c*g,this._z=l*c*g-h*f*m,this._w=l*c*m-h*f*g;break;case"XZY":this._x=h*c*m-l*f*g,this._y=l*f*m-h*c*g,this._z=l*c*g+h*f*m,this._w=l*c*m+h*f*g;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],u=e[9],l=e[2],c=e[6],m=e[10],h=n+a+m;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(c-u)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>m){let f=2*Math.sqrt(1+n-a-m);this._w=(c-u)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>m){let f=2*Math.sqrt(1+a-n-m);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(u+c)/f}else{let f=2*Math.sqrt(1+m-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(u+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,u=e._y,l=e._z,c=e._w;return this._x=n*c+o*a+s*l-r*u,this._y=s*c+o*u+r*a-n*l,this._z=r*c+o*l+n*u-s*a,this._w=o*c-n*a-s*u-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let u=1-e;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);u=Math.sin(u*l)/c,e=Math.sin(e*l)/c,this._x=this._x*u+n*e,this._y=this._y*u+s*e,this._z=this._z*u+r*e,this._w=this._w*u+o*e,this._onChangeCallback()}else this._x=this._x*u+n*e,this._y=this._y*u+s*e,this._z=this._z*u+r*e,this._w=this._w*u+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Jc=class Jc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,u=t.w,l=2*(o*s-a*n),c=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+u*l+o*m-a*c,this.y=n+u*c+a*l-r*m,this.z=s+u*m+r*c-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,u=e.z;return this.x=s*u-r*a,this.y=r*o-n*u,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vl.copy(this).projectOnVector(t),this.sub(Vl)}reflect(t){return this.sub(Vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Jc.prototype.isVector3=!0;var X=Jc,Vl=new X,Qu=new gi,jc=class jc{constructor(t,e,n,s,r,o,a,u,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,u,l)}set(t,e,n,s,r,o,a,u,l){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=u,c[6]=n,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],u=n[6],l=n[1],c=n[4],m=n[7],h=n[2],f=n[5],g=n[8],x=s[0],p=s[3],d=s[6],_=s[1],b=s[4],y=s[7],E=s[2],S=s[5],v=s[8];return r[0]=o*x+a*_+u*E,r[3]=o*p+a*b+u*S,r[6]=o*d+a*y+u*v,r[1]=l*x+c*_+m*E,r[4]=l*p+c*b+m*S,r[7]=l*d+c*y+m*v,r[2]=h*x+f*_+g*E,r[5]=h*p+f*b+g*S,r[8]=h*d+f*y+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],u=t[6],l=t[7],c=t[8];return e*o*c-e*a*l-n*r*c+n*a*u+s*r*l-s*o*u}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],u=t[6],l=t[7],c=t[8],m=c*o-a*l,h=a*u-c*r,f=l*r-o*u,g=e*m+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=m*x,t[1]=(s*l-c*n)*x,t[2]=(a*n-s*o)*x,t[3]=h*x,t[4]=(c*e-s*u)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*u-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let u=Math.cos(r),l=Math.sin(r);return this.set(n*u,n*l,-n*(u*o+l*a)+o+t,-s*l,s*u,-s*(-l*o+u*a)+a+e,0,0,1),this}scale(t,e){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wl.makeScale(t,e)),this}rotate(t){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wl.makeRotation(-t)),this}translate(t,e){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};jc.prototype.isMatrix3=!0;var Gt=jc,Wl=new Gt,th=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hp(){let i={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===De?yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gs]:{primaries:t,whitePoint:n,transfer:yr,toXYZ:th,fromXYZ:eh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:n,transfer:me,toXYZ:th,fromXYZ:eh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),i}var jt=hp();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rs,Zo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rs===void 0&&(Rs=Sr("canvas")),Rs.width=t.width,Rs.height=t.height;let s=Rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dp=0,Xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xl(s[o].image)):r.push(Xl(s[o]))}else r=Xl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var fp=0,ql=new X,Mn=class i extends mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=di,s=di,r=sn,o=Ue,a=Gn,u=kn,l=i.DEFAULT_ANISOTROPY,c=De){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Ss(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=u,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ql).x}get height(){return this.source.getSize(ql).y}get depth(){return this.source.getSize(ql).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ic)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vs:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case Xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vs:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case Xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Ic;Mn.DEFAULT_ANISOTROPY=1;var Qc=class Qc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,u=t.elements,l=u[0],c=u[4],m=u[8],h=u[1],f=u[5],g=u[9],x=u[2],p=u[6],d=u[10];if(Math.abs(c-h)<.01&&Math.abs(m-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+h)<.1&&Math.abs(m+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,y=(f+1)/2,E=(d+1)/2,S=(c+h)/4,v=(m+x)/4,M=(g+p)/4;return b>y&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=v/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=M/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(m-x)*(m-x)+(h-c)*(h-c));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(m-x)/_,this.z=(h-c)/_,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qc.prototype.isVector4=!0;var Zt=Qc,$o=class extends mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Zt(0,0,t,e),this.scissorTest=!1,this.viewport=new Zt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],u=a.images?a.images[0]:a.image;u.width=t,u.height=e,u.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=u.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends $o{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},wr=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fa=class fa{constructor(t,e,n,s,r,o,a,u,l,c,m,h,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,u,l,c,m,h,f,g,x,p)}set(t,e,n,s,r,o,a,u,l,c,m,h,f,g,x,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=u,d[2]=l,d[6]=c,d[10]=m,d[14]=h,d[3]=f,d[7]=g,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),o=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),u=Math.cos(s),l=Math.sin(s),c=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let h=o*c,f=o*m,g=a*c,x=a*m;e[0]=u*c,e[4]=-u*m,e[8]=l,e[1]=f+g*l,e[5]=h-x*l,e[9]=-a*u,e[2]=x-h*l,e[6]=g+f*l,e[10]=o*u}else if(t.order==="YXZ"){let h=u*c,f=u*m,g=l*c,x=l*m;e[0]=h+x*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*m,e[5]=o*c,e[9]=-a,e[2]=f*a-g,e[6]=x+h*a,e[10]=o*u}else if(t.order==="ZXY"){let h=u*c,f=u*m,g=l*c,x=l*m;e[0]=h-x*a,e[4]=-o*m,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*c,e[9]=x-h*a,e[2]=-o*l,e[6]=a,e[10]=o*u}else if(t.order==="ZYX"){let h=o*c,f=o*m,g=a*c,x=a*m;e[0]=u*c,e[4]=g*l-f,e[8]=h*l+x,e[1]=u*m,e[5]=x*l+h,e[9]=f*l-g,e[2]=-l,e[6]=a*u,e[10]=o*u}else if(t.order==="YZX"){let h=o*u,f=o*l,g=a*u,x=a*l;e[0]=u*c,e[4]=x-h*m,e[8]=g*m+f,e[1]=m,e[5]=o*c,e[9]=-a*c,e[2]=-l*c,e[6]=f*m+g,e[10]=h-x*m}else if(t.order==="XZY"){let h=o*u,f=o*l,g=a*u,x=a*l;e[0]=u*c,e[4]=-m,e[8]=l*c,e[1]=h*m+x,e[5]=o*c,e[9]=f*m-g,e[2]=g*m-f,e[6]=a*c,e[10]=x*m+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pp,t,mp)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ki.crossVectors(n,Dn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ki.crossVectors(n,Dn)),ki.normalize(),lo.crossVectors(Dn,ki),s[0]=ki.x,s[4]=lo.x,s[8]=Dn.x,s[1]=ki.y,s[5]=lo.y,s[9]=Dn.y,s[2]=ki.z,s[6]=lo.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],u=n[8],l=n[12],c=n[1],m=n[5],h=n[9],f=n[13],g=n[2],x=n[6],p=n[10],d=n[14],_=n[3],b=n[7],y=n[11],E=n[15],S=s[0],v=s[4],M=s[8],L=s[12],R=s[1],A=s[5],I=s[9],T=s[13],D=s[2],O=s[6],H=s[10],F=s[14],z=s[3],U=s[7],k=s[11],q=s[15];return r[0]=o*S+a*R+u*D+l*z,r[4]=o*v+a*A+u*O+l*U,r[8]=o*M+a*I+u*H+l*k,r[12]=o*L+a*T+u*F+l*q,r[1]=c*S+m*R+h*D+f*z,r[5]=c*v+m*A+h*O+f*U,r[9]=c*M+m*I+h*H+f*k,r[13]=c*L+m*T+h*F+f*q,r[2]=g*S+x*R+p*D+d*z,r[6]=g*v+x*A+p*O+d*U,r[10]=g*M+x*I+p*H+d*k,r[14]=g*L+x*T+p*F+d*q,r[3]=_*S+b*R+y*D+E*z,r[7]=_*v+b*A+y*O+E*U,r[11]=_*M+b*I+y*H+E*k,r[15]=_*L+b*T+y*F+E*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],u=t[9],l=t[13],c=t[2],m=t[6],h=t[10],f=t[14],g=t[3],x=t[7],p=t[11],d=t[15],_=u*f-l*h,b=a*f-l*m,y=a*h-u*m,E=o*f-l*c,S=o*h-u*c,v=o*m-a*c;return e*(x*_-p*b+d*y)-n*(g*_-p*E+d*S)+s*(g*b-x*E+d*v)-r*(g*y-x*S+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],u=t[2],l=t[6],c=t[10];return e*(o*c-a*l)-n*(r*c-a*u)+s*(r*l-o*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],u=t[6],l=t[7],c=t[8],m=t[9],h=t[10],f=t[11],g=t[12],x=t[13],p=t[14],d=t[15],_=e*a-n*o,b=e*u-s*o,y=e*l-r*o,E=n*u-s*a,S=n*l-r*a,v=s*l-r*u,M=c*x-m*g,L=c*p-h*g,R=c*d-f*g,A=m*p-h*x,I=m*d-f*x,T=h*d-f*p,D=_*T-b*I+y*A+E*R-S*L+v*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/D;return t[0]=(a*T-u*I+l*A)*O,t[1]=(s*I-n*T-r*A)*O,t[2]=(x*v-p*S+d*E)*O,t[3]=(h*S-m*v-f*E)*O,t[4]=(u*R-o*T-l*L)*O,t[5]=(e*T-s*R+r*L)*O,t[6]=(p*y-g*v-d*b)*O,t[7]=(c*v-h*y+f*b)*O,t[8]=(o*I-a*R+l*M)*O,t[9]=(n*R-e*I-r*M)*O,t[10]=(g*S-x*y+d*_)*O,t[11]=(m*y-c*S-f*_)*O,t[12]=(a*L-o*A-u*M)*O,t[13]=(e*A-n*L+s*M)*O,t[14]=(x*b-g*E-p*_)*O,t[15]=(c*E-m*b+h*_)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,u=t.z,l=r*o,c=r*a;return this.set(l*o+n,l*a-s*u,l*u+s*a,0,l*a+s*u,c*a+n,c*u-s*o,0,l*u-s*a,c*u+s*o,r*u*u+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,u=e._w,l=r+r,c=o+o,m=a+a,h=r*l,f=r*c,g=r*m,x=o*c,p=o*m,d=a*m,_=u*l,b=u*c,y=u*m,E=n.x,S=n.y,v=n.z;return s[0]=(1-(x+d))*E,s[1]=(f+y)*E,s[2]=(g-b)*E,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(h+d))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(g+b)*v,s[9]=(p-_)*v,s[10]=(1-(h+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Cs.set(s[0],s[1],s[2]).length(),a=Cs.set(s[4],s[5],s[6]).length(),u=Cs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),jn.copy(this);let l=1/o,c=1/a,m=1/u;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=c,jn.elements[5]*=c,jn.elements[6]*=c,jn.elements[8]*=m,jn.elements[9]*=m,jn.elements[10]*=m,e.setFromRotationMatrix(jn),n.x=o,n.y=a,n.z=u,this}makePerspective(t,e,n,s,r,o,a=qn,u=!1){let l=this.elements,c=2*r/(e-t),m=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(u)g=r/(o-r),x=o*r/(o-r);else if(a===qn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Mr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=m,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=qn,u=!1){let l=this.elements,c=2/(e-t),m=2/(n-s),h=-(e+t)/(e-t),f=-(n+s)/(n-s),g,x;if(u)g=1/(o-r),x=o/(o-r);else if(a===qn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Mr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=m,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};fa.prototype.isMatrix4=!0;var ce=fa,Cs=new X,jn=new ce,pp=new X(0,0,0),mp=new X(1,1,1),ki=new X,lo=new X,Dn=new X,nh=new ce,ih=new gi,xi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],u=s[1],l=s[5],c=s[9],m=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(u,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-ee(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ih.setFromEuler(this),this.setFromQuaternion(ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gp=0,sh=new X,Ps=new gi,Ri=new ce,co=new X,mr=new X,xp=new X,vp=new gi,rh=new X(1,0,0),oh=new X(0,1,0),ah=new X(0,0,1),lh={type:"added"},_p={type:"removed"},Is={type:"childadded",child:null},Yl={type:"childremoved",child:null},Zl=!0,$l=!0,ii=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new xi,n=new gi,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Gt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Zl,this.matrixWorldAutoUpdate=$l,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(rh,t)}rotateY(t){return this.rotateOnAxis(oh,t)}rotateZ(t){return this.rotateOnAxis(ah,t)}translateOnAxis(t,e){return sh.copy(t).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rh,t)}translateY(t){return this.translateOnAxis(oh,t)}translateZ(t){return this.translateOnAxis(ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?co.copy(t):co.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(mr,co,this.up):Ri.lookAt(co,mr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(Ri),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lh),Is.child=t,this.dispatchEvent(Is),Is.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_p),Yl.child=t,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lh),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,xp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,u){return a[u.uuid]===void 0&&(a[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let u=a.shapes;if(Array.isArray(u))for(let l=0,c=u.length;l<c;l++){let m=u[l];r(t.shapes,m)}else r(t.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let u=0,l=this.material.length;u<l;u++)a.push(r(t.materials,this.material[u]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let u=this.animations[a];s.animations.push(r(t.animations,u))}}if(e){let a=o(t.geometries),u=o(t.materials),l=o(t.textures),c=o(t.images),m=o(t.shapes),h=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),u.length>0&&(n.materials=u),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),m.length>0&&(n.shapes=m),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let u=[];for(let l in a){let c=a[l];delete c.metadata,u.push(c)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l=t}};ii.DEFAULT_UP=new X(0,1,0);var Yt=class extends ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},yp={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,u=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),d=this._getHandJoint(l,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let c=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],h=c.position.distanceTo(m.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yp)))}return a!==null&&(a.visible=s!==null),u!==null&&(u.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},hs={h:0,s:0,l:0};function Kl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=up(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Kl(o,r,t+1/3),this.g=Kl(o,r,t),this.b=Kl(o,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let n=cd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return jt.workingToColorSpace(pn.copy(this),t),Math.round(ee(pn.r*255,0,255))*65536+Math.round(ee(pn.g*255,0,255))*256+Math.round(ee(pn.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),u,l,c=(a+o)/2;if(a===o)u=0,l=0;else{let m=o-a;switch(l=c<=.5?m/(o+a):m/(2-o-a),o){case n:u=(s-r)/m+(s<r?6:0);break;case s:u=(r-n)/m+2;break;case r:u=(n-s)/m+4;break}u/=6}return t.h=u,t.s=l,t.l=c,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Fn){jt.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(hs),Qn.s===0&&(Qn.h=hs.h),hs.s===0&&(hs.h=Qn.h);let n=Gl(Qn.h,hs.h,e),s=Gl(Qn.s,hs.s,e),r=Gl(Qn.l,hs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new re;re.NAMES=cd;var Ni=class extends ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ti=new X,Ci=new X,Jl=new X,Pi=new X,Ls=new X,Ds=new X,ch=new X,jl=new X,Ql=new X,tc=new X,ec=new Zt,nc=new Zt,ic=new Zt,Tr=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),Ci.subVectors(n,e),Jl.subVectors(t,e);let o=ti.dot(ti),a=ti.dot(Ci),u=ti.dot(Jl),l=Ci.dot(Ci),c=Ci.dot(Jl),m=o*l-a*a;if(m===0)return r.set(0,0,0),null;let h=1/m,f=(l*u-a*c)*h,g=(o*c-a*u)*h;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,u){return this.getBarycoord(t,e,n,s,Pi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,Pi.x),u.addScaledVector(o,Pi.y),u.addScaledVector(a,Pi.z),u)}static getInterpolatedAttribute(t,e,n,s,r,o){return ec.setScalar(0),nc.setScalar(0),ic.setScalar(0),ec.fromBufferAttribute(t,e),nc.fromBufferAttribute(t,n),ic.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ec,r.x),o.addScaledVector(nc,r.y),o.addScaledVector(ic,r.z),o}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),Ci.subVectors(t,e),ti.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ti.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ls.subVectors(s,n),Ds.subVectors(r,n),jl.subVectors(t,n);let u=Ls.dot(jl),l=Ds.dot(jl);if(u<=0&&l<=0)return e.copy(n);Ql.subVectors(t,s);let c=Ls.dot(Ql),m=Ds.dot(Ql);if(c>=0&&m<=c)return e.copy(s);let h=u*m-c*l;if(h<=0&&u>=0&&c<=0&&u-c>0)return o=u/(u-c),e.copy(n).addScaledVector(Ls,o);tc.subVectors(t,r);let f=Ls.dot(tc),g=Ds.dot(tc);if(g>=0&&f<=g)return e.copy(r);let x=f*l-u*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ds,a);let p=c*g-f*m;if(p<=0&&m-c>=0&&f-g>=0)return ch.subVectors(r,s),a=(m-c)/(m-c+(f-g)),e.copy(s).addScaledVector(ch,a);let d=1/(p+x+h);return o=x*d,a=h*d,e.copy(n).addScaledVector(Ls,o).addScaledVector(Ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wi=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(t.matrixWorld),this.union(uo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(gr),ho.subVectors(this.max,gr),Ns.subVectors(t.a,gr),Fs.subVectors(t.b,gr),Us.subVectors(t.c,gr),!sc(Mp,Ns,Fs,Us,ho)))return!1;Hi.subVectors(Fs,Ns),Gi.subVectors(Us,Fs),ds.subVectors(Ns,Us);let e=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-ds.z,ds.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,ds.z,0,-ds.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-ds.y,ds.x,0];return sc(e,Ns,Fs,Us,ho)?(fo.crossVectors(Hi,Gi),e=[fo.x,fo.y,fo.z],sc(e,Ns,Fs,Us,ho)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new X,new X,new X,new X,new X,new X,new X,new X],ei=new X,uo=new Wi,Ns=new X,Fs=new X,Us=new X,Hi=new X,Gi=new X,ds=new X,gr=new X,ho=new X,fo=new X,fs=new X,Mp=[1,0,0,0,1,0,0,0,1];function sc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fs.fromArray(i,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),u=t.dot(fs),l=e.dot(fs),c=n.dot(fs);if(Math.max(-Math.max(u,l,c),Math.min(u,l,c))>a)return!1}return!0}var We=new X,po=new Xt,Sp=0,Le=class extends mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wc,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=t!==void 0?Qa(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ad(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ld(t,this.array)}};var Ar=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Rr=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var je=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},bp=new Wi,xr=new X,rc=new X,Un=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(rc)),this.expandByPoint(xr.copy(t.center).sub(rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wp=0,Xn=new ce,oc=new ii,Os=new X,Nn=new Wi,vr=new Wi,ui=new X,mo=new X,go=new X,ze=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ap(t)?Rr:Ar)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return oc.lookAt(t),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(mo.addVectors(this.boundingBox.min,Nn.min),go.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(mo),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(mo.addVectors(Nn.min,vr.min),go.addVectors(Nn.max,vr.max),Nn.expandByPoint(mo),Nn.expandByPoint(go)):(Nn.expandByPoint(vr.min),Nn.expandByPoint(vr.max))}Nn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ui.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ui));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],u=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)ui.fromBufferAttribute(a,l),u&&(Os.fromBufferAttribute(t,l),ui.add(Os)),s=Math.max(s,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Le(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],u=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new X,u[L]=new X;let c=new X,m=new X,h=new X,f=new Xt,g=new Xt,x=new Xt,p=new X,d=new X;function _(L,R,A){l[L]=l[R]=l[A]=1,c.fromBufferAttribute(n,L),m.fromBufferAttribute(n,R),h.fromBufferAttribute(n,A),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,A),m.sub(c),h.sub(c),g.sub(f),x.sub(f);let I=1/(g.x*x.y-x.x*g.y);isFinite(I)&&(p.copy(m).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(I),d.copy(h).multiplyScalar(g.x).addScaledVector(m,-x.x).multiplyScalar(I),a[L].add(p),a[R].add(p),a[A].add(p),u[L].add(d),u[R].add(d),u[A].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,R=b.length;L<R;++L){let A=b[L],I=A.start,T=A.count;for(let D=I,O=Math.min(t.count,I+T);D<O;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new X,E=new X,S=new X,v=new X;function M(L){S.fromBufferAttribute(s,L),v.copy(S);let R=a[L];y.copy(R),y.sub(S.multiplyScalar(S.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),E.crossVectors(v,R);let I=E.dot(u[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,I)}for(let L=0,R=n.count;L<R;++L)l[L]&&M(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new X,r=new X,o=new X,a=new X,u=new X,l=new X,c=new X,m=new X;if(t)for(let h=0,f=t.count;h<f;h+=3){let g=t.getX(h+0),x=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),c.subVectors(o,r),m.subVectors(s,r),c.cross(m),a.fromBufferAttribute(n,g),u.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(c),u.add(c),l.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,u.x,u.y,u.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),c.subVectors(o,r),m.subVectors(s,r),c.cross(m),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ui.fromBufferAttribute(t,e),ui.normalize(),t.setXYZ(e,ui.x,ui.y,ui.z)}toNonIndexed(){function t(a,u){let l=a.array,c=a.itemSize,m=a.normalized,h=new l.constructor(u.length*c),f=0,g=0;for(let x=0,p=u.length;x<p;x++){a.isInterleavedBufferAttribute?f=u[x]*a.data.stride+a.offset:f=u[x]*c;for(let d=0;d<c;d++)h[g++]=l[f++]}return new Le(h,c,m)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let u=s[a],l=t(u,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let u=[],l=r[a];for(let c=0,m=l.length;c<m;c++){let h=l[c],f=t(h,n);u.push(f)}e.morphAttributes[a]=u}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,u=o.length;a<u;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let l in u)u[l]!==void 0&&(t[l]=u[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let u in n){let l=n[u];t.data.attributes[u]=l.toJSON(t.data)}let s={},r=!1;for(let u in this.morphAttributes){let l=this.morphAttributes[u],c=[];for(let m=0,h=l.length;m<h;m++){let f=l[m];c.push(f.toJSON(t.data))}c.length>0&&(s[u]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(e))}let r=t.morphAttributes;for(let l in r){let c=[],m=r[l];for(let h=0,f=m.length;h<f;h++)c.push(m[h].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,c=o.length;l<c;l++){let m=o[l];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wc,this.updateRanges=[],this.version=0,this.uuid=Ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=uh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=uh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function uh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ss()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var _n=new X,Ys=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Qa(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ad(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ld(t,this.data.array)}},ac=new X,Ep=new X,Tp=new Gt,ni=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ac.subVectors(n,e).cross(Ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Tp.getNormalMatrix(t),s=this.coplanarPoint(ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ap=0,Xi=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=Qs,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=Sc,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let u=r[a];delete u.metadata,o.push(u)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ni().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Li=new X,lc=new X,xo=new X,vo=new X,Pr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lc.copy(t).add(e).multiplyScalar(.5),xo.copy(e).sub(t).normalize(),vo.copy(this.origin).sub(lc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xo),a=vo.dot(this.direction),u=-vo.dot(xo),l=vo.lengthSq(),c=Math.abs(1-o*o),m,h,f,g;if(c>0)if(m=o*u-a,h=o*a-u,g=r*c,m>=0)if(h>=-g)if(h<=g){let x=1/c;m*=x,h*=x,f=m*(m+o*h+2*a)+h*(o*m+h+2*u)+l}else h=r,m=Math.max(0,-(o*h+a)),f=-m*m+h*(h+2*u)+l;else h=-r,m=Math.max(0,-(o*h+a)),f=-m*m+h*(h+2*u)+l;else h<=-g?(m=Math.max(0,-(-o*r+a)),h=m>0?-r:Math.min(Math.max(-r,-u),r),f=-m*m+h*(h+2*u)+l):h<=g?(m=0,h=Math.min(Math.max(-r,-u),r),f=h*(h+2*u)+l):(m=Math.max(0,-(o*r+a)),h=m>0?r:Math.min(Math.max(-r,-u),r),f=-m*m+h*(h+2*u)+l);else h=o>0?-r:r,m=Math.max(0,-(o*h+a)),f=-m*m+h*(h+2*u)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(lc).addScaledVector(xo,h),f}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,u=n+o;return u<0?null:a<0?this.at(u,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,u,l=1/this.direction.x,c=1/this.direction.y,m=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),c>=0?(r=(t.min.y-h.y)*c,o=(t.max.y-h.y)*c):(r=(t.max.y-h.y)*c,o=(t.min.y-h.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-h.z)*m,u=(t.max.z-h.z)*m):(a=(t.max.z-h.z)*m,u=(t.min.z-h.z)*m),n>u||a>s)||((a>n||n!==n)&&(n=a),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,u=a.x,l=a.y,c=a.z,m=t.x-o.x,h=t.y-o.y,f=t.z-o.z,g=e.x-o.x,x=e.y-o.y,p=e.z-o.z,d=n.x-o.x,_=n.y-o.y,b=n.z-o.z,y=Math.abs(u),E=Math.abs(l),S=Math.abs(c),v,M,L,R,A,I,T,D,O,H,F,z;if(y>=E&&y>=S?(L=u,I=m,O=g,z=d,u>=0?(v=l,M=c,R=h,A=f,T=x,D=p,H=_,F=b):(v=c,M=l,R=f,A=h,T=p,D=x,H=b,F=_)):E>=S?(L=l,I=h,O=x,z=_,l>=0?(v=c,M=u,R=f,A=m,T=p,D=g,H=b,F=d):(v=u,M=c,R=m,A=f,T=g,D=p,H=d,F=b)):(L=c,I=f,O=p,z=b,c>=0?(v=u,M=l,R=m,A=h,T=g,D=x,H=d,F=_):(v=l,M=u,R=h,A=m,T=x,D=g,H=_,F=d)),L===0)return null;let U=v/L,k=M/L,q=1/L,et=R-U*I,ft=A-k*I,W=T-U*O,ct=D-k*O,rt=H-U*z,ht=F-k*z,mt=rt*ct-ht*W,Lt=et*ht-ft*rt,pe=W*ft-ct*et;if(s){if(mt<0||Lt<0||pe<0)return null}else if((mt<0||Lt<0||pe<0)&&(mt>0||Lt>0||pe>0))return null;let Pt=mt+Lt+pe;if(Pt===0)return null;let Qt=q*(mt*I+Lt*O+pe*z);return(Pt>0?Qt<0:Qt>0)?null:this.at(Qt/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zs=class extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hh=new ce,ps=new Pr,_o=new Un,dh=new X,yo=new X,Mo=new X,So=new X,fh=new X,ph=new X,mh=new X,bo=new Xt,wo=new Xt,Eo=new Xt,cc=new Zt,To=new Zt,gh=new X,Ao=new X,zt=class extends ii{constructor(t=new ze,e=new Zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let u=this.morphTargetInfluences;if(o&&u){To.setScalar(0);for(let l=0,c=o.length;l<c;l++){let m=u[l];m!==0&&(cc.fromBufferAttribute(o[l],e),a?To.addScaledVector(cc,m):To.addScaledVector(cc.sub(n),m))}n.add(To)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(_o.containsPoint(ps.origin)===!1&&(ps.intersectSphere(_o,dh)===null||ps.origin.distanceToSquared(dh)>(t.far-t.near)**2))&&(hh.copy(r).invert(),ps.copy(t.ray).applyMatrix4(hh),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,u=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,m=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let p=h[g],d=o[p.materialIndex],_=Math.max(p.start,f.start),b=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,E=b;y<E;y+=3){let S=a.getX(y),v=a.getX(y+1),M=a.getX(y+2);s=Ro(this,d,t,n,l,c,m,S,v,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,d=x;p<d;p+=3){let _=a.getX(p),b=a.getX(p+1),y=a.getX(p+2);s=Ro(this,o,t,n,l,c,m,_,b,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(u!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let p=h[g],d=o[p.materialIndex],_=Math.max(p.start,f.start),b=Math.min(u.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,E=b;y<E;y+=3){let S=y,v=y+1,M=y+2;s=Ro(this,d,t,n,l,c,m,S,v,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(u.count,f.start+f.count);for(let p=g,d=x;p<d;p+=3){let _=p,b=p+1,y=p+2;s=Ro(this,o,t,n,l,c,m,_,b,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Rp(i,t,e,n,s,r,o,a){let u;if(t.side===rn?u=n.intersectTriangle(o,r,s,!0,a):u=n.intersectTriangle(s,r,o,t.side===Ki,a),u===null)return null;Ao.copy(a),Ao.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ao);return l<e.near||l>e.far?null:{distance:l,point:Ao.clone(),object:i}}function Ro(i,t,e,n,s,r,o,a,u,l){i.getVertexAttribute("position",a,yo),i.getVertexAttribute("position",u,Mo),i.getVertexAttribute("position",l,So);let c=Rp(i,t,e,n,yo,Mo,So,gh);if(c){let m=new X;Tr.getBarycoord(gh,yo,Mo,So,m),s&&(i.getVertexAttribute("uv",a,bo),i.getVertexAttribute("uv",u,wo),i.getVertexAttribute("uv",l,Eo),c.uv=new Xt().addScaledVector(bo,m.x).addScaledVector(wo,m.y).addScaledVector(Eo,m.z)),r&&(i.getVertexAttribute("uv1",a,bo),i.getVertexAttribute("uv1",u,wo),i.getVertexAttribute("uv1",l,Eo),c.uv1=new Xt().addScaledVector(bo,m.x).addScaledVector(wo,m.y).addScaledVector(Eo,m.z)),o&&(i.getVertexAttribute("normal",a,fh),i.getVertexAttribute("normal",u,ph),i.getVertexAttribute("normal",l,mh),c.normal=new X().addScaledVector(fh,m.x).addScaledVector(ph,m.y).addScaledVector(mh,m.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let h={a,b:u,c:l,normal:new X,materialIndex:0};Tr.getNormal(yo,Mo,So,h.normal),c.face=h,c.barycoord=m}return c}var $s=class extends Mn{constructor(t=null,e=1,n=1,s,r,o,a,u,l=Re,c=Re,m,h){super(null,o,a,u,l,c,s,r,m,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ms=new Un,Cp=new Xt(.5,.5),Co=new X,xs=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,o=new ni){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],u=r[2],l=r[3],c=r[4],m=r[5],h=r[6],f=r[7],g=r[8],x=r[9],p=r[10],d=r[11],_=r[12],b=r[13],y=r[14],E=r[15];if(s[0].setComponents(l-o,f-c,d-g,E-_).normalize(),s[1].setComponents(l+o,f+c,d+g,E+_).normalize(),s[2].setComponents(l+a,f+m,d+x,E+b).normalize(),s[3].setComponents(l-a,f-m,d-x,E-b).normalize(),n)s[4].setComponents(u,h,p,y).normalize(),s[5].setComponents(l-u,f-h,d-p,E-y).normalize();else if(s[4].setComponents(l-u,f-h,d-p,E-y).normalize(),e===qn)s[5].setComponents(l+u,f+h,d+p,E+y).normalize();else if(e===Mr)s[5].setComponents(u,h,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=Cp.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Co.x=s.normal.x>0?t.max.x:t.min.x,Co.y=s.normal.y>0?t.max.y:t.min.y,Co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xh=new ce,Jo=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xs),n[s].setFromProjectionMatrix(xh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var jo=class extends Xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vh=new ce,pc=new Pr,Po=new Un,Io=new X,vs=class extends ii{constructor(t=new ze,e=new jo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,t.ray.intersectsSphere(Po)===!1)return;vh.copy(s).invert(),pc.copy(t.ray).applyMatrix4(vh);let a=r/s.getMaxScaleOnAxis(),u=a*a,l=n.index,m=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=h,x=f;g<x;g++){let p=l.getX(g);Io.fromBufferAttribute(m,p),_h(Io,p,u,s,t,e,this)}}else{let h=Math.max(0,o.start),f=Math.min(m.count,o.start+o.count);for(let g=h,x=f;g<x;g++)Io.fromBufferAttribute(m,g),_h(Io,g,u,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _h(i,t,e,n,s,r,o){let a=pc.distanceSqToPoint(i);if(a<e){let u=new X;pc.closestPointToPoint(i,u),u.applyMatrix4(n);let l=s.ray.origin.distanceTo(u);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:u,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ir=class extends Mn{constructor(t=[],e=Fi,n,s,r,o,a,u,l,c){super(t,e,n,s,r,o,a,u,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qe=class extends Mn{constructor(t,e,n,s,r,o,a,u,l){super(t,e,n,s,r,o,a,u,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var si=class extends Mn{constructor(t,e,n=Hn,s,r,o,a=Re,u=Re,l,c=pi,m=1){if(c!==pi&&c!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:m};super(h,s,r,o,a,u,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Lr=class extends si{constructor(t,e=Hn,n=Fi,s,r,o=Re,a=Re,u,l=pi){let c={width:t,height:t,depth:1},m=[c,c,c,c,c,c];super(t,t,e,n,s,r,o,a,u,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Dr=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qi=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let u=[],l=[],c=[],m=[],h=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(m,2));function g(x,p,d,_,b,y,E,S,v,M,L){let R=y/v,A=E/M,I=y/2,T=E/2,D=S/2,O=v+1,H=M+1,F=0,z=0,U=new X;for(let k=0;k<H;k++){let q=k*A-T;for(let et=0;et<O;et++){let ft=et*R-I;U[x]=ft*_,U[p]=q*b,U[d]=D,l.push(U.x,U.y,U.z),U[x]=0,U[p]=0,U[d]=S>0?1:-1,c.push(U.x,U.y,U.z),m.push(et/v),m.push(1-k/M),F+=1}}for(let k=0;k<M;k++)for(let q=0;q<v;q++){let et=h+q+O*k,ft=h+q+O*(k+1),W=h+(q+1)+O*(k+1),ct=h+(q+1)+O*k;u.push(et,ft,ct),u.push(ft,W,ct),z+=6}a.addGroup(f,z,L),f+=z,h+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Bn=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),u=Math.floor(s),l=a+1,c=u+1,m=t/a,h=e/u,f=[],g=[],x=[],p=[];for(let d=0;d<c;d++){let _=d*h-o;for(let b=0;b<l;b++){let y=b*m-r;g.push(y,-_,0),x.push(0,0,1),p.push(b/a),p.push(1-d/u)}}for(let d=0;d<u;d++)for(let _=0;_<a;_++){let b=_+l*d,y=_+l*(d+1),E=_+1+l*(d+1),S=_+1+l*d;f.push(b,y,S),f.push(y,E,S)}this.setIndex(f),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function bs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(yh(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(yh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=bs(i[e]);for(let s in n)t[s]=n[s]}return t}function yh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Pp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var ud={clone:bs,merge:mn},Ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ip,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=Pp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qo=class extends bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ta=class extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$h,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ea=class extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Bs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Lo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Yi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},na=class extends Yi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hc,endingEnd:hc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],u=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case dc:r=t,a=2*e-n;break;case fc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(u===void 0)switch(this.getSettings_().endingEnd){case dc:o=t,u=2*n-e;break;case fc:o=1,u=n+s[1]-s[0];break;default:o=t-1,u=e}let l=(n-e)*.5,c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(u-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,u=t*a,l=u-a,c=this._offsetPrev,m=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,d=-h*p+2*h*x-h*g,_=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*g+1,b=(-1-f)*p+(1.5+f)*x+.5*g,y=f*p-f*x;for(let E=0;E!==a;++E)r[E]=d*o[c+E]+_*o[l+E]+b*o[u+E]+y*o[m+E];return r}},ia=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,u=t*a,l=u-a,c=(n-e)/(s-e),m=1-c;for(let h=0;h!==a;++h)r[h]=o[l+h]*m+o[u+h]*c;return r}},sa=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ra=class extends Yi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,u=t*a,l=u-a,c=this.inTangents,m=this.outTangents;if(!c||!m){let g=(n-e)/(s-e),x=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*x+o[u+p]*g;return r}let h=a*2,f=t-1;for(let g=0;g!==a;++g){let x=o[l+g],p=o[u+g],d=f*h+g*2,_=m[d],b=m[d+1],y=t*h+g*2,E=c[y],S=c[y+1],v=Np(n,e,_,E,s);r[g]=hd(v,x,b,S,p)}return r}};function hd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Dp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Np(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=hd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let u=Dp(r,t,e,n,s);if(Math.abs(u)<1e-10)break;r=Math.max(0,Math.min(1,r-a/u))}return r}var zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bs(e,this.TimeBufferType),this.values=Bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Bs(t.times,Array),values:Bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Lo(t.settings)&&(n.settings={inTangents:Bs(t.settings.inTangents,Array),outTangents:Bs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ra(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _r:e=this.InterpolantFactoryMethodDiscrete;break;case qo:e=this.InterpolantFactoryMethodLinear;break;case Uo:e=this.InterpolantFactoryMethodSmooth;break;case uc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ht("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Lo(this.settings)&&(Mh(this.settings.inTangents,t),Mh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Lo(this.settings)&&(Sh(this.settings.inTangents,t),Sh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let u=n[a];if(typeof u=="number"&&isNaN(u)){Bt("KeyframeTrack: Time is not a valid number.",this,a,u),t=!1;break}if(o!==null&&o>u){Bt("KeyframeTrack: Out of order keys.",this,a,u,o),t=!1;break}o=u}if(s!==void 0&&cp(s))for(let a=0,u=s.length;a!==u;++a){let l=s[a];if(isNaN(l)){Bt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uo,r=t.length-1,o=1;for(let a=1;a<r;++a){let u=!1,l=t[a],c=t[a+1];if(l!==c&&(a!==1||l!==t[0]))if(s)u=!0;else{let m=a*n,h=m-n,f=m+n;for(let g=0;g!==n;++g){let x=e[m+g];if(x!==e[h+g]||x!==e[f+g]){u=!0;break}}}if(u){if(a!==o){t[o]=t[a];let m=a*n,h=o*n;for(let f=0;f!==n;++f)e[h+f]=e[m+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,u=o*n,l=0;l!==n;++l)e[u+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Sh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=qo;var Zi=class extends zn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=_r;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};oa.prototype.ValueTypeName="color";var aa=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};aa.prototype.ValueTypeName="number";var la=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,u=(n-e)/(s-e),l=t*a;for(let c=l+a;l!==c;l+=4)gi.slerpFlat(r,0,o,l-a,o,l,u);return r}},Nr=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new la(this.times,this.values,this.getValueSize(),t)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends zn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=_r;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};ca.prototype.ValueTypeName="vector";var ua=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,u,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),u?u(c):c},this.setURLModifier=function(c){return u=c,this},this.addHandler=function(c,m){return l.push(c,m),this},this.removeHandler=function(c){let m=l.indexOf(c);return m!==-1&&l.splice(m,2),this},this.getHandler=function(c){for(let m=0,h=l.length;m<h;m+=2){let f=l[m],g=l[m+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dd=new ua,ha=class{constructor(t){this.manager=t!==void 0?t:dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var Do=new X,No=new gi,hi=new X,Fr=class extends ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Do,No,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,No,hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Do,No,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,No,hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Vi=new X,bh=new Xt,wh=new Xt,yn=class extends Fr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yo*2*Math.atan(Math.tan(Hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,bh,wh),e.subVectors(wh,bh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let u=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/u,e-=o.offsetY*n/l,s*=o.width/u,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ks=class extends Fr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,u=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=c*this.view.offsetY,u=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ri=class extends ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var zs=-90,ks=1,Js=class extends ii{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(zs,ks,t,e);s.layers=this.layers,this.add(s);let r=new yn(zs,ks,t,e);r.layers=this.layers,this.add(r);let o=new yn(zs,ks,t,e);o.layers=this.layers,this.add(o);let a=new yn(zs,ks,t,e);a.layers=this.layers,this.add(a);let u=new yn(zs,ks,t,e);u.layers=this.layers,this.add(u);let l=new yn(zs,ks,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,u]=e;for(let l of e)this.remove(l);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,u,l,c]=this.children,m=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(m,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},da=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Yc="\\[\\]\\.:\\/",Fp=new RegExp("["+Yc+"]","g"),Zc="[^"+Yc+"]",Up="[^"+Yc.replace("\\.","")+"]",Op=/((?:WC+[\/:])*)/.source.replace("WC",Zc),Bp=/(WCOD+)?/.source.replace("WCOD",Up),zp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zc),kp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zc),Hp=new RegExp("^"+Op+Bp+zp+kp+"$"),Gp=["material","materials","bones","map"],Fo=["__proto__","constructor","prototype"],mc=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fp,"")}static parseTrackName(t){let e=Hp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let u=n(a.children);if(u)return u}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fo.includes(n)||Fo.includes(e.objectIndex)||Fo.includes(s)||Fo.includes(r)){Bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}u=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(u=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=mc;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hv=new Float32Array(1);var tu=class tu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};tu.prototype.isMatrix2=!0;var gc=tu;function $c(i,t,e,n){let s=Vp(n);switch(e){case Oc:return i*t;case zc:return i*t/s.components*s.byteLength;case va:return i*t/s.components*s.byteLength;case ji:return i*t*2/s.components*s.byteLength;case _a:return i*t*2/s.components*s.byteLength;case Bc:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case ya:return i*t*4/s.components*s.byteLength;case zr:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hr:case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:case wa:return Math.max(i,16)*Math.max(t,8)/4;case Ma:case ba:return Math.max(i,8)*Math.max(t,8)/2;case Ea:case Ta:case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Vr:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Va:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xa:case qa:case Ya:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Za:case $a:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wr:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vp(i){switch(i){case kn:case Dc:return{byteLength:1,components:1};case tr:case Nc:case oi:return{byteLength:2,components:1};case ga:case xa:return{byteLength:2,components:4};case Hn:case ma:case Yn:return{byteLength:4,components:1};case Fc:case Uc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Nd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xp(i){let t=new WeakMap;function e(u,l){let c=u.array,m=u.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,m),u.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=i.HALF_FLOAT;else if(c instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:u.version,size:h}}function n(u,l,c){let m=l.array,h=l.updateRanges;if(i.bindBuffer(c,u),h.length===0)i.bufferSubData(c,0,m);else{h.sort(s);let f=0;for(let g=1;g<h.length;g++){let x=h[f],p=h[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,h[f]=p)}h.length=f+1;for(let g=0,x=h.length;g<x;g++){let p=h[g];i.bufferSubData(c,p.start*m.BYTES_PER_ELEMENT,m,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(u,l){return u.start-l.start}function r(u){return u.isInterleavedBufferAttribute&&(u=u.data),t.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);let l=t.get(u);l&&(i.deleteBuffer(l.buffer),t.delete(u))}function a(u,l){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let m=t.get(u);(!m||m.version<u.version)&&t.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let c=t.get(u);if(c===void 0)t.set(u,e(u,l));else if(c.version<u.version){if(c.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,u,l),c.version=u.version}}return{get:r,remove:o,update:a}}var qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yp=`#ifdef USE_ALPHAHASH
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
#endif`,Zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jp=`#ifdef USE_AOMAP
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
#endif`,Qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tm=`#ifdef USE_BATCHING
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
#endif`,em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rm=`#ifdef USE_IRIDESCENCE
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
#endif`,om=`#ifdef USE_BUMPMAP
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mm=`#define PI 3.141592653589793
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
} // validated`,gm=`vec3 transformedNormal = objectNormal;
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
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lm=`#ifdef USE_GRADIENTMAP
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
}`,Dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Um=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Om=`#ifdef USE_ANISOTROPY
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
#endif`,Bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gm=`PhysicalMaterial material;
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
#endif`,Vm=`uniform sampler2D dfgLUT;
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
}`,Wm=`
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ym=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e0=`#if defined( USE_POINTS_UV )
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
#endif`,n0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r0=`#if defined( USE_MORPHCOLORS )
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
#endif`,o0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`#ifdef USE_MORPHTARGETS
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
#endif`,l0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p0=`#ifdef USE_NORMALMAP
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
#endif`,m0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P0=`float getShadowMask() {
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
}`,I0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,D0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N0=`#ifdef USE_SKINNING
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
#endif`,F0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q0=`uniform sampler2D t2D;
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform float backgroundBlurriness;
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`#include <common>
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
}`,j0=`#if DEPTH_PACKING == 3200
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
}`,Q0=`#define DISTANCE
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
}`,tg=`#define DISTANCE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,og=`uniform vec3 diffuse;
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
}`,ag=`#define LAMBERT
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
}`,lg=`#define LAMBERT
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
}`,cg=`#define MATCAP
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
}`,ug=`#define MATCAP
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
}`,hg=`#define NORMAL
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
}`,dg=`#define NORMAL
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
}`,fg=`#define PHONG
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
}`,pg=`#define PHONG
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
}`,mg=`#define STANDARD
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
}`,gg=`#define STANDARD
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
}`,xg=`#define TOON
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
}`,vg=`#define TOON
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
}`,_g=`uniform float size;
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
}`,yg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,Sg=`uniform vec3 color;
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
}`,bg=`uniform float rotation;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:qp,alphahash_pars_fragment:Yp,alphamap_fragment:Zp,alphamap_pars_fragment:$p,alphatest_fragment:Kp,alphatest_pars_fragment:Jp,aomap_fragment:jp,aomap_pars_fragment:Qp,batching_pars_vertex:tm,batching_vertex:em,begin_vertex:nm,beginnormal_vertex:im,bsdfs:sm,iridescence_fragment:rm,bumpmap_pars_fragment:om,clipping_planes_fragment:am,clipping_planes_pars_fragment:lm,clipping_planes_pars_vertex:cm,clipping_planes_vertex:um,color_fragment:hm,color_pars_fragment:dm,color_pars_vertex:fm,color_vertex:pm,common:mm,defaultnormal_vertex:gm,displacementmap_pars_vertex:xm,displacementmap_vertex:vm,emissivemap_fragment:_m,emissivemap_pars_fragment:ym,colorspace_fragment:Mm,colorspace_pars_fragment:Sm,envmap_fragment:bm,envmap_common_pars_fragment:wm,envmap_pars_fragment:Em,envmap_pars_vertex:Tm,envmap_physical_pars_fragment:Om,envmap_vertex:Am,fog_vertex:Rm,fog_pars_vertex:Cm,fog_fragment:Pm,fog_pars_fragment:Im,gradientmap_pars_fragment:Lm,lightmap_pars_fragment:Dm,lights_lambert_fragment:Nm,lights_lambert_pars_fragment:Fm,lights_pars_begin:Um,lights_toon_fragment:Bm,lights_toon_pars_fragment:zm,lights_phong_fragment:km,lights_phong_pars_fragment:Hm,lights_physical_fragment:Gm,lights_physical_pars_fragment:Vm,lights_fragment_begin:Wm,lights_fragment_maps:Xm,lights_fragment_end:qm,lightprobes_pars_fragment:Ym,logdepthbuf_fragment:Zm,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:Km,logdepthbuf_vertex:Jm,map_fragment:jm,map_pars_fragment:Qm,map_particle_fragment:t0,map_particle_pars_fragment:e0,metalnessmap_fragment:n0,metalnessmap_pars_fragment:i0,morphinstance_vertex:s0,morphcolor_vertex:r0,morphnormal_vertex:o0,morphtarget_pars_vertex:a0,morphtarget_vertex:l0,normal_fragment_begin:c0,normal_fragment_maps:u0,normal_pars_fragment:h0,normal_pars_vertex:d0,normal_vertex:f0,normalmap_pars_fragment:p0,clearcoat_normal_fragment_begin:m0,clearcoat_normal_fragment_maps:g0,clearcoat_pars_fragment:x0,iridescence_pars_fragment:v0,opaque_fragment:_0,packing:y0,premultiplied_alpha_fragment:M0,project_vertex:S0,dithering_fragment:b0,dithering_pars_fragment:w0,roughnessmap_fragment:E0,roughnessmap_pars_fragment:T0,shadowmap_pars_fragment:A0,shadowmap_pars_vertex:R0,shadowmap_vertex:C0,shadowmask_pars_fragment:P0,skinbase_vertex:I0,skinning_pars_vertex:L0,skinning_vertex:D0,skinnormal_vertex:N0,specularmap_fragment:F0,specularmap_pars_fragment:U0,tonemapping_fragment:O0,tonemapping_pars_fragment:B0,transmission_fragment:z0,transmission_pars_fragment:k0,uv_pars_fragment:H0,uv_pars_vertex:G0,uv_vertex:V0,worldpos_vertex:W0,background_vert:X0,background_frag:q0,backgroundCube_vert:Y0,backgroundCube_frag:Z0,cube_vert:$0,cube_frag:K0,depth_vert:J0,depth_frag:j0,distance_vert:Q0,distance_frag:tg,equirect_vert:eg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:sg,meshbasic_vert:rg,meshbasic_frag:og,meshlambert_vert:ag,meshlambert_frag:lg,meshmatcap_vert:cg,meshmatcap_frag:ug,meshnormal_vert:hg,meshnormal_frag:dg,meshphong_vert:fg,meshphong_frag:pg,meshphysical_vert:mg,meshphysical_frag:gg,meshtoon_vert:xg,meshtoon_frag:vg,points_vert:_g,points_frag:yg,shadow_vert:Mg,shadow_frag:Sg,sprite_vert:bg,sprite_frag:wg},Yr=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ir(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qi(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:_s});r.uniforms.tEquirect.value=e;let o=new zt(s,r),a=e.minFilter;return e.minFilter===Ue&&(e.minFilter=sn),new Js(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},nl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Js(1,10,null),this._boxMesh=new zt(new qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Fi||t.mapping===Ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function il(i,t,e){return new Yr(i,{minFilter:Ue,generateMipmaps:t,type:oi,colorSpace:gs,depthBuffer:e})}function nr(i,t,e){return new bn({name:i,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:rn,blending:_s,depthTest:!1,depthWrite:!1})}function fd(i){return nr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pd(i){return nr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Eg=256,md=256,Tg=512,iu=class{constructor(t){this._cubeMapGenerator=new nl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ja(6/r),16),Eg),a=Math.min(2*o,md),u=2/a,l=2/o,c=Math.max(Math.sqrt(Math.max(r*r-l*l/3-u*u/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=il(o,!1,!1),n.texture.minFilter=sn);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ag());let h=this._blurMaterial.uniforms;return h.envMap.value=m.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(m.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*c/u):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fi||t.mapping===Ji?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ja(s),md),Tg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=il(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ag(){return nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var bt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Mi={basic:{uniforms:mn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:mn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:mn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:mn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:mn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new re(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:mn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:mn([bt.points,bt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:mn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:mn([bt.common,bt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:mn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:mn([bt.sprite,bt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:mn([bt.common,bt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:mn([bt.lights,bt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Mi.physical={uniforms:mn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var tl={r:0,b:0,g:0},Rg=new ce,Fd=new Gt;Fd.set(-1,0,0,0,1,0,0,0,1);function Cg(i,t,e,n,s,r){let o=new re(0),a=s===!0?0:1,u,l,c=null,m=0,h=null,f=new WeakMap,g=null;function x(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let v=S.mapping;(v===Fi||v===Ji||v===Or||v===Br)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(E):S=t.get(S)}return S}function p(E){let S=E.background,v=f.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(E,v));let M=E.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==M){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new iu(i)),v.renderTarget=g.fromTexture(S,M,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=M}return v.renderTarget.texture}function d(E){let S=!1,v=x(E);v===null?b(o,a):v&&v.isColor&&(b(v,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,S){let v=x(S);v&&v.isCubeTexture?(l===void 0&&(l=new zt(new qi(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:bs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Fd),l.material.toneMapped=jt.getTransfer(v.colorSpace)!==me,(c!==v||m!==v.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,c=v,m=v.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(u===void 0&&(u=new zt(new Bn(2,2),new bn({name:"BackgroundMaterial",uniforms:bs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=v,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.toneMapped=jt.getTransfer(v.colorSpace)!==me,v.matrixAutoUpdate===!0&&v.updateMatrix(),u.material.uniforms.uvTransform.value.copy(v.matrix),(c!==v||m!==v.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,c=v,m=v.version,h=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null))}function b(E,S){E.getRGB(tl,qc(i)),e.buffers.color.setClear(tl.r,tl.g,tl.b,S,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),a=S,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,b(o,a)},render:d,addToRenderList:_,dispose:y}}function Pg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(A,I,T,D,O){let H=!1,F=m(A,D,T,I);r!==F&&(r=F,l(r.object)),H=f(A,D,T,O),H&&g(A,D,T,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,y(A,I,T,D),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function u(){return i.createVertexArray()}function l(A){return i.bindVertexArray(A)}function c(A){return i.deleteVertexArray(A)}function m(A,I,T,D){let O=D.wireframe===!0,H=n[I.id];H===void 0&&(H={},n[I.id]=H);let F=A.isInstancedMesh===!0?A.id:0,z=H[F];z===void 0&&(z={},H[F]=z);let U=z[T.id];U===void 0&&(U={},z[T.id]=U);let k=U[O];return k===void 0&&(k=h(u()),U[O]=k),k}function h(A){let I=[],T=[],D=[];for(let O=0;O<e;O++)I[O]=0,T[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:T,attributeDivisors:D,object:A,attributes:{},index:null}}function f(A,I,T,D){let O=r.attributes,H=I.attributes,F=0,z=T.getAttributes();for(let U in z)if(z[U].location>=0){let q=O[U],et=H[U];if(et===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(et=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(et=A.instanceColor)),q===void 0||q.attribute!==et||et&&q.data!==et.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function g(A,I,T,D){let O={},H=I.attributes,F=0,z=T.getAttributes();for(let U in z)if(z[U].location>=0){let q=H[U];q===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(q=A.instanceColor));let et={};et.attribute=q,q&&q.data&&(et.data=q.data),O[U]=et,F++}r.attributes=O,r.attributesNum=F,r.index=D}function x(){let A=r.newAttributes;for(let I=0,T=A.length;I<T;I++)A[I]=0}function p(A){d(A,0)}function d(A,I){let T=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;T[A]=1,D[A]===0&&(i.enableVertexAttribArray(A),D[A]=1),O[A]!==I&&(i.vertexAttribDivisor(A,I),O[A]=I)}function _(){let A=r.newAttributes,I=r.enabledAttributes;for(let T=0,D=I.length;T<D;T++)I[T]!==A[T]&&(i.disableVertexAttribArray(T),I[T]=0)}function b(A,I,T,D,O,H,F){F===!0?i.vertexAttribIPointer(A,I,T,O,H):i.vertexAttribPointer(A,I,T,D,O,H)}function y(A,I,T,D){x();let O=D.attributes,H=T.getAttributes(),F=I.defaultAttributeValues;for(let z in H){let U=H[z];if(U.location>=0){let k=O[z];if(k===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(k=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(k=A.instanceColor)),k!==void 0){let q=k.normalized,et=k.itemSize,ft=t.get(k);if(ft===void 0)continue;let W=ft.buffer,ct=ft.type,rt=ft.bytesPerElement,ht=ct===i.INT||ct===i.UNSIGNED_INT||k.gpuType===ma;if(k.isInterleavedBufferAttribute){let mt=k.data,Lt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,pe=k.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Pt=0;Pt<U.locationSize;Pt++)d(U.location+Pt,mt.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Pt=0;Pt<U.locationSize;Pt++)p(U.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Pt=0;Pt<U.locationSize;Pt++)b(U.location+Pt,et/U.locationSize,ct,q,Lt*rt,(pe+et/U.locationSize*Pt)*rt,ht)}else{if(k.isInstancedBufferAttribute){for(let mt=0;mt<U.locationSize;mt++)d(U.location+mt,k.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let mt=0;mt<U.locationSize;mt++)p(U.location+mt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let mt=0;mt<U.locationSize;mt++)b(U.location+mt,et/U.locationSize,ct,q,et*rt,et/U.locationSize*mt*rt,ht)}}else if(F!==void 0){let q=F[z];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(U.location,q);break;case 3:i.vertexAttrib3fv(U.location,q);break;case 4:i.vertexAttrib4fv(U.location,q);break;default:i.vertexAttrib1fv(U.location,q)}}}}_()}function E(){L();for(let A in n){let I=n[A];for(let T in I){let D=I[T];for(let O in D){let H=D[O];for(let F in H)c(H[F].object),delete H[F];delete D[O]}}delete n[A]}}function S(A){if(n[A.id]===void 0)return;let I=n[A.id];for(let T in I){let D=I[T];for(let O in D){let H=D[O];for(let F in H)c(H[F].object),delete H[F];delete D[O]}}delete n[A.id]}function v(A){for(let I in n){let T=n[I];for(let D in T){let O=T[D];if(O[A.id]===void 0)continue;let H=O[A.id];for(let F in H)c(H[F].object),delete H[F];delete O[A.id]}}}function M(A){for(let I in n){let T=n[I],D=A.isInstancedMesh===!0?A.id:0,O=T[D];if(O!==void 0){for(let H in O){let F=O[H];for(let z in F)c(F[z].object),delete F[z];delete O[H]}delete T[D],Object.keys(T).length===0&&delete n[I]}}}function L(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function Ig(i,t,e){let n;function s(u){n=u}function r(u,l){i.drawArrays(n,u,l),e.update(l,n,1)}function o(u,l,c){c!==0&&(i.drawArraysInstanced(n,u,l,c),e.update(l,n,c))}function a(u,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,l,0,c);let h=0;for(let f=0;f<c;f++)h+=l[f];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Lg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Gn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==kn&&v!==Yn&&!M&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=u(l);c!==l&&(Ht("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:E,samples:S}}function Dg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ni,a=new Gt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){let f=m.length!==0||h||n!==0||s;return s=h,n=m.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,h){e=c(m,h,0)},this.setState=function(m,h,f){let g=m.clippingPlanes,x=m.clipIntersection,p=m.clipShadows,d=i.get(m);if(!s||g===null||g.length===0||r&&!p)r?c(null):l();else{let _=r?0:n,b=_*4,y=d.clippingState||null;u.value=y,y=c(g,h,b,f);for(let E=0;E!==b;++E)y[E]=e[E];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){u.value!==e&&(u.value=e,u.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(m,h,f,g){let x=m!==null?m.length:0,p=null;if(x!==0){if(p=u.value,g!==!0||p===null){let d=f+x*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<d)&&(p=new Float32Array(d));for(let b=0,y=f;b!==x;++b,y+=4)o.copy(m[b]).applyMatrix4(_,a),o.normal.toArray(p,y),p[y+3]=o.constant}u.value=p,u.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var gd=256,Ng=3,Fg=20,Ud=256,Od=16,Ug=3,Og=new X,Bg=new re,sl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Og}=r,u=this._renderer;this._setSize(o);let l=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let m=u.autoClear,h=u.autoClearColor,f=u.autoClearDepth,g=u.autoClearStencil,x=t.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,x===null&&(t.background=u.getClearColor(Bg));let p=new Js(n,s,c);return p.position.copy(a),p.update(u,t),u.autoClear=m,u.autoClearColor=h,u.autoClearDepth=f,u.autoClearStencil=g,t.background=x,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gd,ja(t))}_fromTexture(t,e){t.mapping===Fi||t.mapping===Ji?this._setSize(t.image.length===0?gd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=il(t,!1,!1),n=Math.log2(t)-Ng;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=il(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zg(),this._integrationMaterial=kg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Od);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Ug)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let u=a>0?Math.log2(e)+.5*Math.log2(6/(Ud*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=u,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Hg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function zg(){return nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ud}u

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
	`)}function kg(){return nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Od}},`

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
	`)}function Hg(){return nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fg}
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
	`)}function Gg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Or||f===Br)if(t.has(h)){let g=t.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new Yr(g.height);return x.fromEquirectangularTexture(i,h),t.set(h,x),h.addEventListener("dispose",l),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===Or||f===Br,x=f===Fi||f===Ji;if(g||x){let p=e.get(h),d=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new sl(i)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let _=h.image;return g&&_&&_.height>0||x&&_&&u(_)?(n===null&&(n=new sl(i)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",c),p.texture):null}}}return h}function a(h,f){return f===Or?h.mapping=Fi:f===Br&&(h.mapping=Ji),h}function u(h){let f=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&f++;return f===g}function l(h){let f=h.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Vg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fi("WebGLRenderer: "+n+" extension not supported."),s}}}function Wg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){u(g.target)}function u(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function c(g){let x=g.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function m(g){let x=g.index,p=g.attributes.position,d=0;if(p===void 0)return;let _=x!==null?x.count:p.count-1,b=p.count>=65535?Rr:Ar,y=new b(Math.ceil(_/3)*6,1),E=y.array;if(x!==null){let v=x.array;d=x.version;for(let M=0,L=0;M<_;M+=3){let R=v[M+0],A=v[M+1],I=v[M+2];E[L++]=R,E[L++]=A,E[L++]=A,E[L++]=I,E[L++]=I,E[L++]=R}}else{d=p.version;for(let v=0,M=0;v<_;v+=3){let L=v+0,R=v+1,A=v+2;E[M++]=L,E[M++]=R,E[M++]=R,E[M++]=A,E[M++]=A,E[M++]=L}}y.version=d;let S=r.get(g);S&&t.remove(S),r.set(g,y)}function h(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&m(g)}else m(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&u(x)}}return{get:l,update:c,getWireframeAttribute:h,dispose:f}}function Xg(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function u(m,h){i.drawElements(n,h,r,m*o),e.update(h,n,1)}function l(m,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,m*o,f),e.update(h,n,f))}function c(m,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,m,0,f);let x=0;for(let p=0;p<f;p++)x+=h[p];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=u,this.renderInstances=l,this.renderMultiDraw=c}function qg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Bt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yg(i,t,e){let n=new WeakMap,s=new Zt;function r(o,a,u){let l=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=c!==void 0?c.length:0,h=n.get(a);if(h===void 0||h.count!==m){let L=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let y=a.attributes.position.count*b,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*E*4*m),v=new wr(S,y,E,m);v.type=Yn,v.needsUpdate=!0;let M=b*4;for(let R=0;R<m;R++){let A=p[R],I=d[R],T=_[R],D=y*E*4*R;for(let O=0;O<A.count;O++){let H=O*M;f===!0&&(s.fromBufferAttribute(A,O),S[D+H+0]=s.x,S[D+H+1]=s.y,S[D+H+2]=s.z,S[D+H+3]=0),g===!0&&(s.fromBufferAttribute(I,O),S[D+H+4]=s.x,S[D+H+5]=s.y,S[D+H+6]=s.z,S[D+H+7]=0),x===!0&&(s.fromBufferAttribute(T,O),S[D+H+8]=s.x,S[D+H+9]=s.y,S[D+H+10]=s.z,S[D+H+11]=T.itemSize===4?s.w:1)}}h={count:m,texture:v,size:new Xt(y,E)},n.set(a,h),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;u.getUniforms().setValue(i,"morphTargetBaseInfluence",g),u.getUniforms().setValue(i,"morphTargetInfluences",l)}u.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Zg(i,t,e,n,s){let r=new WeakMap;function o(l){let c=s.render.frame,m=l.geometry,h=t.get(l,m);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",u)===!1&&l.addEventListener("dispose",u),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function a(){r=new WeakMap}function u(l){let c=l.target;c.removeEventListener("dispose",u),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var $g={[wc]:"LINEAR_TONE_MAPPING",[Ec]:"REINHARD_TONE_MAPPING",[Tc]:"CINEON_TONE_MAPPING",[Ac]:"ACES_FILMIC_TONE_MAPPING",[Cc]:"AGX_TONE_MAPPING",[Pc]:"NEUTRAL_TONE_MAPPING",[Rc]:"CUSTOM_TONE_MAPPING"};function Kg(i,t,e,n,s,r){let o=new Sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,u=null,l=null,c=new ze;c.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new je([0,2,0,0,2,0],2));let m=new Qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new zt(c,m),f=new Ks(-1,1,1,-1,0,1),g=null,x=null,p=!1,d,_=null,b=[],y=!1,E=performance.now();this.setSize=function(S,v){o.setSize(S,v),a!==null&&a.setSize(S,v),u!==null&&u.setSize(S,v);for(let M=0;M<b.length;M++){let L=b[M];L.setSize&&L.setSize(S,v)}},this.setEffects=function(S){b=S,y=b.length>0&&b[0].isRenderPass===!0;let v=o.width,M=o.height;b.length>0&&a===null&&(a=new Sn(v,M,{type:oi,depthBuffer:!1,stencilBuffer:!1}),u=new Sn(v,M,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&b.some(R=>R.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&l===null&&(l=new si(v,M),r===!0&&(l.format=_i,l.type=Ms)),o.dispose(),o.depthTexture=L?l:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let R=0;R<b.length;R++){let A=b[R];A.setSize&&A.setSize(v,M),L&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(S,v){if(p||S.toneMapping===vi&&b.length===0)return!1;if(_=v,v!==null){let M=v.width,L=v.height;(o.width!==M||o.height!==L)&&this.setSize(M,L)}return y===!1&&S.setRenderTarget(o),d=S.toneMapping,S.toneMapping=vi,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=d,p=!0;let v=performance.now(),M=(v-E)/1e3;E=v;let L=o,R=a;for(let A=0;A<b.length;A++){let I=b[A];I.enabled!==!1&&(I.render(S,R,L,M),I.needsSwap!==!1&&(L=R,R=R===a?u:a))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,m.defines={},jt.getTransfer(g)===me&&(m.defines.SRGB_TRANSFER="");let A=$g[x];A&&(m.defines[A]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(_),S.render(h,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),u!==null&&u.dispose(),l!==null&&l.dispose(),c.dispose(),m.dispose()}}var Bd=new Mn,zd=new si(1,1),kd=new Lr(1),Hd=new wr,Gd=new Ko,Vd=new Ir,xd=[],vd=[],_d=new Float32Array(16),yd=new Float32Array(9),Md=new Float32Array(4);function ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xd[s];if(r===void 0&&(r=new Float32Array(s),xd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ol(i,t){let e=vd[t];e===void 0&&(e=new Int32Array(t),vd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function e1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;Md.set(n),i.uniformMatrix2fv(this.addr,!1,Md),Ke(e,n)}}function n1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;yd.set(n),i.uniformMatrix3fv(this.addr,!1,yd),Ke(e,n)}}function i1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;_d.set(n),i.uniformMatrix4fv(this.addr,!1,_d),Ke(e,n)}}function s1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function l1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function c1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function al(i){return i.version===0&&(i.compareFunction=Vc,i.needsUpdate=!0),i}function d1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=al(zd):r=Bd,e.setTexture2D(t||r,s)}function f1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gd,s)}function p1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=al(kd):r=Vd,e.setTextureCube(t||r,s)}function m1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hd,s)}function g1(i){switch(i){case 5126:return Jg;case 35664:return jg;case 35665:return Qg;case 35666:return t1;case 35674:return e1;case 35675:return n1;case 35676:return i1;case 5124:case 35670:return s1;case 35667:case 35671:return r1;case 35668:case 35672:return o1;case 35669:case 35673:return a1;case 5125:return l1;case 36294:return c1;case 36295:return u1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return f1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}function x1(i,t){i.uniform1fv(this.addr,t)}function v1(i,t){let e=ir(t,this.size,2);i.uniform2fv(this.addr,e)}function _1(i,t){let e=ir(t,this.size,3);i.uniform3fv(this.addr,e)}function y1(i,t){let e=ir(t,this.size,4);i.uniform4fv(this.addr,e)}function M1(i,t){let e=ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function S1(i,t){let e=ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b1(i,t){let e=ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function w1(i,t){i.uniform1iv(this.addr,t)}function E1(i,t){i.uniform2iv(this.addr,t)}function T1(i,t){i.uniform3iv(this.addr,t)}function A1(i,t){i.uniform4iv(this.addr,t)}function R1(i,t){i.uniform1uiv(this.addr,t)}function C1(i,t){i.uniform2uiv(this.addr,t)}function P1(i,t){i.uniform3uiv(this.addr,t)}function I1(i,t){i.uniform4uiv(this.addr,t)}function L1(i,t,e){let n=this.cache,s=t.length,r=ol(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=al(zd):o=Bd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function D1(i,t,e){let n=this.cache,s=t.length,r=ol(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gd,r[o])}function N1(i,t,e){let n=this.cache,s=t.length,r=ol(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=al(kd):o=Vd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function F1(i,t,e){let n=this.cache,s=t.length,r=ol(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hd,r[o])}function U1(i){switch(i){case 5126:return x1;case 35664:return v1;case 35665:return _1;case 35666:return y1;case 35674:return M1;case 35675:return S1;case 35676:return b1;case 5124:case 35670:return w1;case 35667:case 35671:return E1;case 35668:case 35672:return T1;case 35669:case 35673:return A1;case 5125:return R1;case 36294:return C1;case 36295:return P1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return F1}}var su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=g1(e.type)}},ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U1(e.type)}},ou=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},eu=/(\w+)(\])?(\[|\.)?/g;function Sd(i,t){i.seq.push(t),i.map[t.id]=t}function O1(i,t,e){let n=i.name,s=n.length;for(eu.lastIndex=0;;){let r=eu.exec(n),o=eu.lastIndex,a=r[1],u=r[2]==="]",l=r[3];if(u&&(a=a|0),l===void 0||l==="["&&o+2===s){Sd(e,l===void 0?new su(a,i,t):new ru(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new ou(a),Sd(e,m)),e=m}}}var er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),u=t.getUniformLocation(e,a.name);O1(a,u,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],u=n[a.id];u.needsUpdate!==!1&&a.setValue(t,u.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function bd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var B1=37297,z1=0;function k1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var wd=new Gt;function H1(i){jt._getMatrix(wd,jt.workingColorSpace,i);let t=`mat3( ${wd.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case yr:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ed(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+k1(i.getShaderSource(t),a)}else return r}function G1(i,t){let e=H1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var V1={[wc]:"Linear",[Ec]:"Reinhard",[Tc]:"Cineon",[Ac]:"ACESFilmic",[Cc]:"AgX",[Pc]:"Neutral",[Rc]:"Custom"};function W1(i,t){let e=V1[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var el=new X;function X1(){jt.getLuminanceCoefficients(el);let i=el.x.toFixed(4),t=el.y.toFixed(4),e=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function Y1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function qr(i){return i!==""}function Td(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ad(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $1=/^[ \t]*#include +<([\w\d./]+)>/gm;function au(i){return i.replace($1,K1)}function K1(i,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return au(e)}var J1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(i){return i.replace(J1,j1)}function j1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Q1={[Ur]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};function tx(i){return Q1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ex={[Ji]:"ENVMAP_MODE_REFRACTION"};function nx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ex[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ix={[bc]:"ENVMAP_BLENDING_MULTIPLY",[qh]:"ENVMAP_BLENDING_MIX",[Yh]:"ENVMAP_BLENDING_ADD"};function sx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ix[i.combine]||"ENVMAP_BLENDING_NONE"}function rx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,u=tx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=nx(e),m=sx(e),h=q1(e),f=Y1(r),g=s.createProgram(),x,p,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(qr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(qr).join(`
`),p.length>0&&(p+=`
`)):(x=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),p=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==vi?W1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,G1("linearToOutputTexel",e.outputColorSpace),X1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qr).join(`
`)),o=au(o),o=Td(o,e),o=Ad(o,e),a=au(a),a=Td(a,e),a=Ad(a,e),o=Rd(o),a=Rd(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=d+x+o,b=d+p+a,y=bd(s,s.VERTEX_SHADER,_),E=bd(s,s.FRAGMENT_SHADER,b);s.attachShader(g,y),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(R){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(y)||"",T=s.getShaderInfoLog(E)||"",D=A.trim(),O=I.trim(),H=T.trim(),F=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,E);else{let U=Ed(s,y,"vertex"),k=Ed(s,E,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+U+`
`+k)}else D!==""?Ht("WebGLProgram: Program Info Log:",D):(O===""||H==="")&&(z=!1);z&&(R.diagnostics={runnable:F,programLog:D,vertexShader:{log:O,prefix:x},fragmentShader:{log:H,prefix:p}})}s.deleteShader(y),s.deleteShader(E),v=new er(s,g),M=Z1(s,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,B1)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}var ox=0,lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cu(t),e.set(t,n)),n}},cu=class{constructor(t){this.id=ox++,this.code=t,this.usedTimes=0}};function ax(i){return i===ji||i===Vr||i===Wr}function lx(i,t,e,n,s,r){let o=new Er,a=new lu,u=new Set,l=[],c=new Map,m=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return u.add(v),v===0?"uv":`uv${v}`}function g(v,M,L,R,A,I){let T=R.fog,D=A.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=t.get(v.envMap||O,H),z=h[v.type],U=n.precision;v.precision!==null&&(U=n.getMaxPrecision(v.precision),U!==v.precision&&Ht("WebGLProgram.getParameters:",v.precision,"not supported, using",U,"instead."));let k=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,q=k!==void 0?k.length:0,et=0;D.morphAttributes.position!==void 0&&(et=1),D.morphAttributes.normal!==void 0&&(et=2),D.morphAttributes.color!==void 0&&(et=3);let ft,W,ct,rt;if(z){let St=Mi[z];ft=St.vertexShader,W=St.fragmentShader}else{ft=v.vertexShader,W=v.fragmentShader;let St=a.getVertexShaderStage(v),$t=a.getFragmentShaderStage(v);a.update(v,St,$t),ct=St.id,rt=$t.id}let ht=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Lt=A.isInstancedMesh===!0,pe=A.isBatchedMesh===!0,Pt=!!v.map,Qt=!!v.matcap,ae=!!F,qt=ae&&F.isPMREMTexture===!0,Fe=!!v.aoMap,se=!!v.lightMap,Ye=!!v.bumpMap&&v.wireframe===!1,le=!!v.normalMap,Ge=!!v.displacementMap,_e=!!v.emissiveMap,cn=!!v.metalnessMap,un=!!v.roughnessMap,xn=v.anisotropy>0,V=v.clearcoat>0,An=v.diffuseRoughness>0,Ee=v.dispersion>0,Te=v.retroreflectivity>0,xt=v.iridescence>0,ye=v.sheen>0,Ft=v.transmission>0,Ot=xn&&!!v.anisotropyMap,N=V&&!!v.clearcoatMap,C=V&&!!v.clearcoatNormalMap,Y=V&&!!v.clearcoatRoughnessMap,at=An&&!!v.diffuseRoughnessMap,st=xt&&!!v.iridescenceMap,gt=xt&&!!v.iridescenceThicknessMap,nt=ye&&!!v.sheenColorMap,$=ye&&!!v.sheenRoughnessMap,J=!!v.specularMap,pt=!!v.specularColorMap,Et=!!v.specularIntensityMap,B=Ft&&!!v.transmissionMap,tt=Ft&&!!v.thicknessMap,lt=!!v.gradientMap,dt=!!v.alphaMap,vt=v.alphaTest>0,Mt=!!v.alphaHash,Ut=!!v.extensions,ut=vi;v.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ut=i.toneMapping);let Wt=qt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,It={shaderID:z,shaderType:v.type,shaderName:v.name,vertexShader:ft,fragmentShader:W,defines:v.defines,customVertexShaderID:ct,customFragmentShaderID:rt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:U,batching:pe,batchingColor:pe&&A._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&A.instanceColor!==null,instancingMorph:Lt&&A.morphTexture!==null,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pt,matcap:Qt,envMap:ae,envMapMode:ae&&F.mapping,envMapPMREM:qt,envMapMaxLod:qt?Wt.length-1:null,envMapSize:qt?Wt[0].width:null,aoMap:Fe,lightMap:se,bumpMap:Ye,normalMap:le,displacementMap:Ge,emissiveMap:_e,normalMapObjectSpace:le&&v.normalMapType===Kh,normalMapTangentSpace:le&&v.normalMapType===kc,packedNormalMap:le&&v.normalMapType===kc&&ax(v.normalMap.format),metalnessMap:cn,roughnessMap:un,anisotropy:xn,anisotropyMap:Ot,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:C,clearcoatRoughnessMap:Y,diffuseRoughness:An,diffuseRoughnessMap:at,dispersion:Ee,retroreflection:Te,iridescence:xt,iridescenceMap:st,iridescenceThicknessMap:gt,sheen:ye,sheenColorMap:nt,sheenRoughnessMap:$,specularMap:J,specularColorMap:pt,specularIntensityMap:Et,transmission:Ft,transmissionMap:B,thicknessMap:tt,gradientMap:lt,opaque:v.transparent===!1&&v.blending===Qs&&v.alphaToCoverage===!1,alphaMap:dt,alphaTest:vt,alphaHash:Mt,combine:v.combine,mapUv:Pt&&f(v.map.channel),aoMapUv:Fe&&f(v.aoMap.channel),lightMapUv:se&&f(v.lightMap.channel),bumpMapUv:Ye&&f(v.bumpMap.channel),normalMapUv:le&&f(v.normalMap.channel),displacementMapUv:Ge&&f(v.displacementMap.channel),emissiveMapUv:_e&&f(v.emissiveMap.channel),metalnessMapUv:cn&&f(v.metalnessMap.channel),roughnessMapUv:un&&f(v.roughnessMap.channel),anisotropyMapUv:Ot&&f(v.anisotropyMap.channel),clearcoatMapUv:N&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:st&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(v.sheenRoughnessMap.channel),specularMapUv:J&&f(v.specularMap.channel),specularColorMapUv:pt&&f(v.specularColorMap.channel),specularIntensityMapUv:Et&&f(v.specularIntensityMap.channel),transmissionMapUv:B&&f(v.transmissionMap.channel),thicknessMapUv:tt&&f(v.thicknessMap.channel),alphaMapUv:dt&&f(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(le||xn),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!D.attributes.uv&&(Pt||dt),fog:!!T,useFog:v.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&le===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:mt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:et,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:Pt&&v.map.isVideoTexture===!0&&jt.getTransfer(v.map.colorSpace)===me,decodeVideoTextureEmissive:_e&&v.emissiveMap.isVideoTexture===!0&&jt.getTransfer(v.emissiveMap.colorSpace)===me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ge,flipSided:v.side===rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ut&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&v.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return It.vertexUv1s=u.has(1),It.vertexUv2s=u.has(2),It.vertexUv3s=u.has(3),u.clear(),It}function x(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)M.push(L),M.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(p(M,v),d(M,v)),M.push(v.customProgramCacheKey),M.join()}function p(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function d(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let M=h[v.type],L;if(M){let R=Mi[M];L=ud.clone(R.uniforms)}else L=v.uniforms;return L}function b(v,M){let L=c.get(M);return L!==void 0?++L.usedTimes:(L=new rx(i,M,v,s),l.push(L),c.set(M,L)),L}function y(v){if(--v.usedTimes===0){let M=l.indexOf(v);l[M]=l[l.length-1],l.pop(),c.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:E,programs:l,dispose:S}}function cx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,u){i.get(o)[a]=u}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ux(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Id(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,g,x,p,d){let _=i[t];return _===void 0?(_={id:h.id,object:h,geometry:f,material:g,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:d},i[t]=_):(_.id=h.id,_.object=h,_.geometry=f,_.material=g,_.materialVariant=o(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=p,_.group=d),t++,_}function u(h,f,g,x,p,d,_){_.reversedDepth===!0&&(p=-p);let b=a(h,f,g,x,p,d);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):e.push(b)}function l(h,f,g,x,p,d){let _=a(h,f,g,x,p,d);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function c(h,f){e.length>1&&e.sort(h||ux),n.length>1&&n.sort(f||Pd),s.length>1&&s.sort(f||Pd)}function m(){for(let h=t,f=i.length;h<f;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:u,unshift:l,finish:m,sort:c}}function hx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Id,i.set(n,[o])):s>=r.length?(o=new Id,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function dx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new re};break;case"SpotLight":e={position:new X,direction:new X,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function fx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var px=0;function mx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function gx(i){let t=new dx,e=fx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new ce,o=new ce;function a(l){let c=0,m=0,h=0,f=0,g=0,x=0,p=0,d=0,_=0,b=0,y=0,E=0,S=0,v=0,M=0,L=0;l.sort(mx);for(let A=0,I=l.length;A<I;A++){let T=l[A],D=T.color,O=T.intensity,H=T.distance,F=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===ji?F=T.shadow.map.texture:F=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)c+=D.r*O,m+=D.g*O,h+=D.b*O;else if(T.isSunLight){let z=t.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let U=T.shadow,k=e.get(T);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[g]=k,n.sunShadowMap[g]=F;let q=U.getViewportCount();for(let et=0;et<q;et++)n.sunShadowMatrix[x+et]=U.getMatrix(et),n.sunShadowCascade[x+et]=U._cascadeData[et];x+=q,g++}n.sun[f]=z,f++}else if(T.isDirectionalLight){let z=t.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let U=T.shadow,k=e.get(T);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=T.shadow.matrix,E++}n.directional[p]=z,p++}else if(T.isSpotLight){let z=t.get(T);z.position.setFromMatrixPosition(T.matrixWorld),z.color.copy(D).multiplyScalar(O),z.distance=H,z.coneCos=Math.cos(T.angle),z.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),z.decay=T.decay,n.spot[_]=z;let U=T.shadow;if(T.map&&(n.spotLightMap[M]=T.map,M++,U.updateMatrices(T),T.castShadow&&L++),n.spotLightMatrix[_]=U.matrix,T.castShadow){let k=e.get(T);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=F,v++}_++}else if(T.isRectAreaLight){let z=t.get(T);z.color.copy(D).multiplyScalar(O),z.halfWidth.set(T.width*.5,0,0),z.halfHeight.set(0,T.height*.5,0),n.rectArea[b]=z,b++}else if(T.isPointLight){let z=t.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),z.distance=T.distance,z.decay=T.decay,T.castShadow){let U=T.shadow,k=e.get(T);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,k.shadowCameraNear=U.camera.near,k.shadowCameraFar=U.camera.far,n.pointShadow[d]=k,n.pointShadowMap[d]=F,n.pointShadowMatrix[d]=T.shadow.matrix,S++}n.point[d]=z,d++}else if(T.isHemisphereLight){let z=t.get(T);z.skyColor.copy(T.color).multiplyScalar(O),z.groundColor.copy(T.groundColor).multiplyScalar(O),n.hemi[y]=z,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=m,n.ambient[2]=h;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==d||R.spotLength!==_||R.rectAreaLength!==b||R.hemiLength!==y||R.numSunShadows!==g||R.numDirectionalShadows!==E||R.numPointShadows!==S||R.numSpotShadows!==v||R.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=p,n.spot.length=_,n.rectArea.length=b,n.point.length=d,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,R.sunLength=f,R.directionalLength=p,R.pointLength=d,R.spotLength=_,R.rectAreaLength=b,R.hemiLength=y,R.numSunShadows=g,R.numDirectionalShadows=E,R.numPointShadows=S,R.numSpotShadows=v,R.numSpotMaps=M,n.version=px++)}function u(l,c){let m=0,h=0,f=0,g=0,x=0,p=0,d=c.matrixWorldInverse;for(let _=0,b=l.length;_<b;_++){let y=l[_];if(y.isSunLight){let E=n.sun[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(d),m++}else if(y.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),h++}else if(y.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),g++}else if(y.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),o.identity(),r.copy(y.matrixWorld),r.premultiply(d),o.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),f++}else if(y.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(d),p++}}}return{setup:a,setupView:u,state:n}}function Ld(i){let t=new gx(i),e=[],n=[],s=[];function r(m){c.camera=m,e.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):e.push(m)}function a(m){n.push(m)}function u(){t.setup(e),s.sort((m,h)=>m.priority-h.priority||m.id-h.id)}function l(m){t.setupView(e,m)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:u,setupLightsView:l,pushLight:o,pushShadow:a}}function xx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ld(i),t.set(s,[a])):r>=o.length?(a=new Ld(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_x=`uniform sampler2D shadow_pass;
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
}`,yx=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Mx=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Dd=new ce,Xr=new X,nu=new X;function Sx(i,t,e){let n=new xs,s=new Xt,r=new Xt,o=new Zt,a=new ta,u=new ea,l={},c=e.maxTextureSize,m={[Ki]:rn,[rn]:Ki,[ge]:ge},h=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:vx,fragmentShader:_x}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new ze;g.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new zt(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ur;let d=this.type;this.render=function(S,v,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Ah&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ur);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(_s),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let T=d!==this.type;T&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(O=>O.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,O=S.length;D<O;D++){let H=S[D],F=H.shadow;if(F===void 0){Ht("WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let z=F.getFrameExtents();s.multiply(z),r.copy(F.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/z.x),s.x=r.x*z.x,F.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/z.y),s.y=r.y*z.y,F.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=U,F.map===null||T===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===js){if(H.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Sn(s.x,s.y,{format:ji,type:oi,minFilter:sn,magFilter:sn,generateMipmaps:!1}),F.map.texture.name=H.name+".shadowMap",F.map.depthTexture=new si(s.x,s.y,Yn),F.map.depthTexture.name=H.name+".shadowMapDepth",F.map.depthTexture.format=pi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Re,F.map.depthTexture.magFilter=Re}else H.isPointLight?(F.map=new Yr(s.x),F.map.depthTexture=new Lr(s.x,Hn)):(F.map=new Sn(s.x,s.y),F.map.depthTexture=new si(s.x,s.y,Hn)),F.map.depthTexture.name=H.name+".shadowMap",F.map.depthTexture.format=pi,this.type===Ur?(F.map.depthTexture.compareFunction=U?Gc:Hc,F.map.depthTexture.minFilter=sn,F.map.depthTexture.magFilter=sn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Re,F.map.depthTexture.magFilter=Re);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let k=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();H.isPointLight!==!0&&F.updateMatrices(H,M);let q=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:M.layers;for(let et=0;et<k;et++){let ft=F.getCamera(et);if(H.isPointLight){let W=F.camera,ct=F.matrix,rt=H.distance||W.far;rt!==W.far&&(W.far=rt,W.updateProjectionMatrix()),Xr.setFromMatrixPosition(H.matrixWorld),W.position.copy(Xr),nu.copy(W.position),nu.add(yx[et]),W.up.copy(Mx[et]),W.lookAt(nu),W.updateMatrixWorld(),ct.makeTranslation(-Xr.x,-Xr.y,-Xr.z),Dd.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Dd,W.coordinateSystem,W.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,et),i.clear();else{et===0&&(i.setRenderTarget(F.map),i.clear());let W=F.getViewport(et);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),I.viewport(o)}n=F.getFrustum(et),y(v,M,ft,H,q,this.type)}F.isPointLightShadow!==!0&&this.type===js&&_(F,M),F.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(L,R,A)};function _(S,v){let M=t.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Sn(s.x,s.y,{format:ji,type:oi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,M,h,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,M,f,x,null)}function b(S,v,M,L){let R=null,A=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)R=A;else if(R=M.isPointLight===!0?u:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=R.uuid,T=v.uuid,D=l[I];D===void 0&&(D={},l[I]=D);let O=D[T];O===void 0&&(O=R.clone(),D[T]=O,v.addEventListener("dispose",E)),R=O}if(R.visible=v.visible,R.wireframe=v.wireframe,L===js?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:m[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let I=i.properties.get(R);I.light=M}return R}function y(S,v,M,L,R,A){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===js)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let D=t.update(S),O=S.material;if(Array.isArray(O)){let H=D.groups;for(let F=0,z=H.length;F<z;F++){let U=H[F],k=O[U.materialIndex];if(k&&k.visible){let q=b(S,k,L,A);S.onBeforeShadow(i,S,v,M,D,q,U),i.renderBufferDirect(M,null,D,q,S,U),S.onAfterShadow(i,S,v,M,D,q,U)}}}else if(O.visible){let H=b(S,O,L,A);S.onBeforeShadow(i,S,v,M,D,H,null),i.renderBufferDirect(M,null,D,H,S,null),S.onAfterShadow(i,S,v,M,D,H,null)}}let T=S.children;for(let D=0,O=T.length;D<O;D++)y(T[D],v,M,L,R,A)}function E(S){S.target.removeEventListener("dispose",E);for(let M in l){let L=l[M],R=S.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function bx(i,t){function e(){let B=!1,tt=new Zt,lt=null,dt=new Zt(0,0,0,0);return{setMask:function(vt){lt!==vt&&!B&&(i.colorMask(vt,vt,vt,vt),lt=vt)},setLocked:function(vt){B=vt},setClear:function(vt,Mt,Ut,ut,Wt){Wt===!0&&(vt*=ut,Mt*=ut,Ut*=ut),tt.set(vt,Mt,Ut,ut),dt.equals(tt)===!1&&(i.clearColor(vt,Mt,Ut,ut),dt.copy(tt))},reset:function(){B=!1,lt=null,dt.set(-1,0,0,0)}}}function n(){let B=!1,tt=!1,lt=null,dt=null,vt=null;return{setReversed:function(Mt){if(tt!==Mt){let Ut=t.get("EXT_clip_control");Mt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),tt=Mt;let ut=vt;vt=null,this.setClear(ut)}},getReversed:function(){return tt},setTest:function(Mt){Mt?mt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(Mt){lt!==Mt&&!B&&(i.depthMask(Mt),lt=Mt)},setFunc:function(Mt){if(tt&&(Mt=od[Mt]),dt!==Mt){switch(Mt){case Bo:i.depthFunc(i.NEVER);break;case zo:i.depthFunc(i.ALWAYS);break;case ko:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case Ho:i.depthFunc(i.EQUAL);break;case Go:i.depthFunc(i.GEQUAL);break;case Vo:i.depthFunc(i.GREATER);break;case Wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=Mt}},setLocked:function(Mt){B=Mt},setClear:function(Mt){vt!==Mt&&(vt=Mt,tt&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){B=!1,lt=null,dt=null,vt=null,tt=!1}}}function s(){let B=!1,tt=null,lt=null,dt=null,vt=null,Mt=null,Ut=null,ut=null,Wt=null;return{setTest:function(It){B||(It?mt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(It){tt!==It&&!B&&(i.stencilMask(It),tt=It)},setFunc:function(It,St,$t){(lt!==It||dt!==St||vt!==$t)&&(i.stencilFunc(It,St,$t),lt=It,dt=St,vt=$t)},setOp:function(It,St,$t){(Mt!==It||Ut!==St||ut!==$t)&&(i.stencilOp(It,St,$t),Mt=It,Ut=St,ut=$t)},setLocked:function(It){B=It},setClear:function(It){Wt!==It&&(i.clearStencil(It),Wt=It)},reset:function(){B=!1,tt=null,lt=null,dt=null,vt=null,Mt=null,Ut=null,ut=null,Wt=null}}}let r=new e,o=new n,a=new s,u={},l=new WeakMap,c={},m={},h={},f=new WeakMap,g=[],x=null,p=!1,d=null,_=null,b=null,y=null,E=null,S=null,v=null,M=new re(0,0,0),L=0,R=!1,A=null,I=null,T=null,D=null,O=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,z=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=z>=1):U.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=z>=2);let k=null,q={},et=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),W=new Zt().fromArray(et),ct=new Zt().fromArray(ft);function rt(B,tt,lt,dt){let vt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(B,Mt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<lt;Ut++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(tt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return Mt}let ht={};ht[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(i.DEPTH_TEST),o.setFunc(Gs),le(!1),Ge(xc),mt(i.CULL_FACE),se(_s);function mt(B){c[B]!==!0&&(i.enable(B),c[B]=!0)}function Lt(B){c[B]!==!1&&(i.disable(B),c[B]=!1)}function pe(B,tt){return B===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===tt&&h[i.READ_FRAMEBUFFER]===tt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,tt),h[i.DRAW_FRAMEBUFFER]=tt,h[i.READ_FRAMEBUFFER]=tt,!0):h[B]===tt?!1:(i.bindFramebuffer(B,tt),h[B]=tt,!0)}function Pt(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),h[B]||null}function Qt(B,tt){let lt=g,dt=!1;if(B){lt=f.get(tt),lt===void 0&&(lt=[],f.set(tt,lt));let vt=B.textures;if(lt.length!==vt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Ut=vt.length;Mt<Ut;Mt++)lt[Mt]=i.COLOR_ATTACHMENT0+Mt;lt.length=vt.length,dt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,dt=!0);dt&&i.drawBuffers(lt)}function ae(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let qt={[ys]:i.FUNC_ADD,[Ch]:i.FUNC_SUBTRACT,[Ph]:i.FUNC_REVERSE_SUBTRACT};qt[Ih]=i.MIN,qt[Lh]=i.MAX;let Fe={[Dh]:i.ZERO,[Nh]:i.ONE,[Fh]:i.SRC_COLOR,[Mc]:i.SRC_ALPHA,[Hh]:i.SRC_ALPHA_SATURATE,[zh]:i.DST_COLOR,[Oh]:i.DST_ALPHA,[Uh]:i.ONE_MINUS_SRC_COLOR,[Sc]:i.ONE_MINUS_SRC_ALPHA,[kh]:i.ONE_MINUS_DST_COLOR,[Bh]:i.ONE_MINUS_DST_ALPHA,[Gh]:i.CONSTANT_COLOR,[Vh]:i.ONE_MINUS_CONSTANT_COLOR,[Wh]:i.CONSTANT_ALPHA,[Xh]:i.ONE_MINUS_CONSTANT_ALPHA};function se(B,tt,lt,dt,vt,Mt,Ut,ut,Wt,It){if(B===_s){p===!0&&(Lt(i.BLEND),p=!1);return}if(p===!1&&(mt(i.BLEND),p=!0),B!==Rh){if(B!==d||It!==R){if((_!==ys||E!==ys)&&(i.blendEquation(i.FUNC_ADD),_=ys,E=ys),It)switch(B){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vc:i.blendFunc(i.ONE,i.ONE);break;case _c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Bt("WebGLState: Invalid blending: ",B);break}else switch(B){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _c:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yc:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",B);break}b=null,y=null,S=null,v=null,M.set(0,0,0),L=0,d=B,R=It}return}vt=vt||tt,Mt=Mt||lt,Ut=Ut||dt,(tt!==_||vt!==E)&&(i.blendEquationSeparate(qt[tt],qt[vt]),_=tt,E=vt),(lt!==b||dt!==y||Mt!==S||Ut!==v)&&(i.blendFuncSeparate(Fe[lt],Fe[dt],Fe[Mt],Fe[Ut]),b=lt,y=dt,S=Mt,v=Ut),(ut.equals(M)===!1||Wt!==L)&&(i.blendColor(ut.r,ut.g,ut.b,Wt),M.copy(ut),L=Wt),d=B,R=!1}function Ye(B,tt){B.side===ge?Lt(i.CULL_FACE):mt(i.CULL_FACE);let lt=B.side===rn;tt&&(lt=!lt),le(lt),B.blending===Qs&&B.transparent===!1?se(_s):se(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let dt=B.stencilWrite;a.setTest(dt),dt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),cn(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(B){A!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),A=B)}function Ge(B){B!==Eh?(mt(i.CULL_FACE),B!==I&&(B===xc?i.cullFace(i.BACK):B===Th?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),I=B}function _e(B){B!==T&&(F&&i.lineWidth(B),T=B)}function cn(B,tt,lt){B?(mt(i.POLYGON_OFFSET_FILL),(D!==tt||O!==lt)&&(D=tt,O=lt,o.getReversed()&&(tt=-tt,lt=-lt),i.polygonOffset(tt,lt))):Lt(i.POLYGON_OFFSET_FILL)}function un(B){B?mt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function xn(B){B===void 0&&(B=i.TEXTURE0+H-1),k!==B&&(i.activeTexture(B),k=B)}function V(B,tt,lt){lt===void 0&&(k===null?lt=i.TEXTURE0+H-1:lt=k);let dt=q[lt];dt===void 0&&(dt={type:void 0,texture:void 0},q[lt]=dt),(dt.type!==B||dt.texture!==tt)&&(k!==lt&&(i.activeTexture(lt),k=lt),i.bindTexture(B,tt||ht[B]),dt.type=B,dt.texture=tt)}function An(){let B=q[k];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Ee(){try{i.compressedTexImage2D(...arguments)}catch(B){Bt("WebGLState:",B)}}function Te(){try{i.compressedTexImage3D(...arguments)}catch(B){Bt("WebGLState:",B)}}function xt(){try{i.texSubImage2D(...arguments)}catch(B){Bt("WebGLState:",B)}}function ye(){try{i.texSubImage3D(...arguments)}catch(B){Bt("WebGLState:",B)}}function Ft(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Bt("WebGLState:",B)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Bt("WebGLState:",B)}}function N(){try{i.texStorage2D(...arguments)}catch(B){Bt("WebGLState:",B)}}function C(){try{i.texStorage3D(...arguments)}catch(B){Bt("WebGLState:",B)}}function Y(){try{i.texImage2D(...arguments)}catch(B){Bt("WebGLState:",B)}}function at(){try{i.texImage3D(...arguments)}catch(B){Bt("WebGLState:",B)}}function st(B){return m[B]!==void 0?m[B]:i.getParameter(B)}function gt(B,tt){m[B]!==tt&&(i.pixelStorei(B,tt),m[B]=tt)}function nt(B){W.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),W.copy(B))}function $(B){ct.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ct.copy(B))}function J(B,tt){let lt=l.get(tt);lt===void 0&&(lt=new WeakMap,l.set(tt,lt));let dt=lt.get(B);dt===void 0&&(dt=i.getUniformBlockIndex(tt,B.name),i.uniformBlockBinding(tt,dt,dt),lt.set(B,dt))}function pt(B,tt,lt){let vt=l.get(tt).get(B);u[vt]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,lt),u[vt]=lt)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},m={},k=null,q={},h={},u={},f=new WeakMap,g=[],x=null,p=!1,d=null,_=null,b=null,y=null,E=null,S=null,v=null,M=new re(0,0,0),L=0,R=!1,A=null,I=null,T=null,D=null,O=null,W.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Lt,bindFramebuffer:pe,getBoundFramebuffer:Pt,drawBuffers:Qt,useProgram:ae,setBlending:se,setMaterial:Ye,setFlipSided:le,setCullFace:Ge,setLineWidth:_e,setPolygonOffset:cn,setScissorTest:un,activeTexture:xn,bindTexture:V,unbindTexture:An,compressedTexImage2D:Ee,compressedTexImage3D:Te,texImage2D:Y,texImage3D:at,pixelStorei:gt,getParameter:st,updateUBOMapping:J,uniformBlockBinding:pt,texStorage2D:N,texStorage3D:C,texSubImage2D:xt,texSubImage3D:ye,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Ot,scissor:nt,viewport:$,reset:Et}}function wx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xt,c=new WeakMap,m=new Set,h,f=new WeakMap,g=new Set,x=new FinalizationRegistry(N=>g.delete(N)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(N,C){return p?new OffscreenCanvas(N,C):Sr("canvas")}function _(N,C,Y){let at=1,st=Ot(N);if((st.width>Y||st.height>Y)&&(at=Y/Math.max(st.width,st.height)),at<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let gt=Math.floor(at*st.width),nt=Math.floor(at*st.height);h===void 0&&(h=d(gt,nt));let $=C?d(gt,nt):h;return $.width=gt,$.height=nt,$.getContext("2d").drawImage(N,0,0,gt,nt),Ht("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+gt+"x"+nt+")."),$}else return"data"in N&&Ht("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),N;return N}function b(N){return N.type===Yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function y(N){i.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(N,C,Y,at,st,gt=!1){if(N!==null){if(i[N]!==void 0)return i[N];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let nt;at&&(nt=t.get("EXT_texture_norm16"),nt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=C;if(C===i.RED&&(Y===i.FLOAT&&($=i.R32F),Y===i.HALF_FLOAT&&($=i.R16F),Y===i.UNSIGNED_BYTE&&($=i.R8),Y===i.UNSIGNED_SHORT&&nt&&($=nt.R16_EXT),Y===i.SHORT&&nt&&($=nt.R16_SNORM_EXT)),C===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&($=i.R8UI),Y===i.UNSIGNED_SHORT&&($=i.R16UI),Y===i.UNSIGNED_INT&&($=i.R32UI),Y===i.BYTE&&($=i.R8I),Y===i.SHORT&&($=i.R16I),Y===i.INT&&($=i.R32I)),C===i.RG&&(Y===i.FLOAT&&($=i.RG32F),Y===i.HALF_FLOAT&&($=i.RG16F),Y===i.UNSIGNED_BYTE&&($=i.RG8),Y===i.UNSIGNED_SHORT&&nt&&($=nt.RG16_EXT),Y===i.SHORT&&nt&&($=nt.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&($=i.RG8UI),Y===i.UNSIGNED_SHORT&&($=i.RG16UI),Y===i.UNSIGNED_INT&&($=i.RG32UI),Y===i.BYTE&&($=i.RG8I),Y===i.SHORT&&($=i.RG16I),Y===i.INT&&($=i.RG32I)),C===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&($=i.RGB8UI),Y===i.UNSIGNED_SHORT&&($=i.RGB16UI),Y===i.UNSIGNED_INT&&($=i.RGB32UI),Y===i.BYTE&&($=i.RGB8I),Y===i.SHORT&&($=i.RGB16I),Y===i.INT&&($=i.RGB32I)),C===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&($=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&($=i.RGBA16UI),Y===i.UNSIGNED_INT&&($=i.RGBA32UI),Y===i.BYTE&&($=i.RGBA8I),Y===i.SHORT&&($=i.RGBA16I),Y===i.INT&&($=i.RGBA32I)),C===i.RGB&&(Y===i.UNSIGNED_SHORT&&nt&&($=nt.RGB16_EXT),Y===i.SHORT&&nt&&($=nt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),C===i.RGBA){let J=gt?yr:jt.getTransfer(st);Y===i.FLOAT&&($=i.RGBA32F),Y===i.HALF_FLOAT&&($=i.RGBA16F),Y===i.UNSIGNED_BYTE&&($=J===me?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&nt&&($=nt.RGBA16_EXT),Y===i.SHORT&&nt&&($=nt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(N,C){let Y;return N?C===null||C===Hn||C===Ms?Y=i.DEPTH24_STENCIL8:C===Yn?Y=i.DEPTH32F_STENCIL8:C===tr&&(Y=i.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Hn||C===Ms?Y=i.DEPTH_COMPONENT24:C===Yn?Y=i.DEPTH_COMPONENT32F:C===tr&&(Y=i.DEPTH_COMPONENT16),Y}function M(N,C){return b(N)===!0||N.isFramebufferTexture&&N.minFilter!==Re&&N.minFilter!==sn?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function L(N){let C=new WeakRef(N);n.get(N).__ref=C,g.add(C),x.register(N,C,C)}function R(N){let C=n.get(N).__ref;C!==void 0&&(g.delete(C),x.unregister(C))}function A(N){T(N.target)}function I(N){D(N.target)}function T(N){N.removeEventListener("dispose",A),R(N),H(N),N.isVideoTexture&&c.delete(N),N.isHTMLTexture&&m.delete(N)}function D(N){N.removeEventListener("dispose",I),R(N),z(N)}function O(){for(let N of g){let C=N.deref();C!==void 0&&(C.isRenderTarget===!0?D(C):T(C))}g.clear(),m.clear()}function H(N){let C=n.get(N);if(C.__webglInit===void 0)return;let Y=N.source,at=f.get(Y);if(at){let st=at[C.__cacheKey];st.usedTimes--,st.usedTimes===0&&F(N),Object.keys(at).length===0&&f.delete(Y)}n.remove(N)}function F(N){let C=n.get(N);i.deleteTexture(C.__webglTexture);let Y=N.source,at=f.get(Y);delete at[C.__cacheKey],o.memory.textures--}function z(N){let C=n.get(N);C.__depthDisposeCallback&&C.__depthDisposeCallback();let Y=N.depthTexture;if(Y&&Y.renderTarget===N&&T(Y),N.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(C.__webglFramebuffer[st]))for(let gt=0;gt<C.__webglFramebuffer[st].length;gt++)i.deleteFramebuffer(C.__webglFramebuffer[st][gt]);else i.deleteFramebuffer(C.__webglFramebuffer[st]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[st])}else{if(Array.isArray(C.__webglFramebuffer))for(let st=0;st<C.__webglFramebuffer.length;st++)i.deleteFramebuffer(C.__webglFramebuffer[st]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let st=0;st<C.__webglColorRenderbuffer.length;st++)C.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[st]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let at=N.textures;for(let st=0,gt=at.length;st<gt;st++){let nt=n.get(at[st]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(at[st])}n.remove(N)}let U=0;function k(){U=0}function q(){return U}function et(N){U=N}function ft(){let N=U;return N>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,N}function W(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.mipmapsAutoUpdate),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function ct(N,C){let Y=n.get(N);if(N.isVideoTexture&&ye(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Y.__version!==N.version){let at=N.image;if(at===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{se(Y,N,C);return}}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+C)}function rt(N,C){let Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){se(Y,N,C);return}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+C)}function ht(N,C){let Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){se(Y,N,C);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+C)}function mt(N,C){let Y=n.get(N);if(N.version>0&&Y.__version!==N.version){Ye(Y,N,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+C)}let Lt={[Vs]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[Xo]:i.MIRRORED_REPEAT},pe={[Re]:i.NEAREST,[pa]:i.NEAREST_MIPMAP_NEAREST,[Lc]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[Zh]:i.LINEAR_MIPMAP_NEAREST,[Ue]:i.LINEAR_MIPMAP_LINEAR},Pt={[jh]:i.NEVER,[Vc]:i.ALWAYS,[Qh]:i.LESS,[Hc]:i.LEQUAL,[td]:i.EQUAL,[Gc]:i.GEQUAL,[ed]:i.GREATER,[nd]:i.NOTEQUAL};function Qt(N,C){let Y=C.magFilter,at=C.minFilter;if(C.type===Yn&&C.format!==pi&&C.format!==_i&&t.has("OES_texture_float_linear")===!1&&((Y!==Re||at!==Re&&at!==pa)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Re,at=at!==Re&&at!==sn&&C.mipmaps.length>0?pa:Re),i.texParameteri(N,i.TEXTURE_WRAP_S,Lt[C.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Lt[C.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Lt[C.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,pe[Y]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,pe[at]),C.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Pt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Re||C.minFilter!==Lc&&C.minFilter!==Ue||C.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function ae(N,C){let Y=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",A),L(C));let at=C.source,st=f.get(at);st===void 0&&(st={},f.set(at,st));let gt=W(C);if(gt!==N.__cacheKey){st[gt]===void 0&&(st[gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),st[gt].usedTimes++;let nt=st[N.__cacheKey];nt!==void 0&&(st[N.__cacheKey].usedTimes--,nt.usedTimes===0&&F(C)),N.__cacheKey=gt,N.__webglTexture=st[gt].texture}return Y}function qt(N,C,Y){return Math.floor(Math.floor(N/Y)/C)}function Fe(N,C,Y,at){let gt=N.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,Y,at,C.data);else{gt.sort((Et,B)=>Et.start-B.start);let nt=0;for(let Et=1;Et<gt.length;Et++){let B=gt[nt],tt=gt[Et],lt=B.start+B.count,dt=qt(tt.start,C.width,4),vt=qt(B.start,C.width,4);tt.start<=lt+1&&dt===vt&&qt(tt.start+tt.count-1,C.width,4)===dt?B.count=Math.max(B.count,tt.start+tt.count-B.start):(++nt,gt[nt]=tt)}gt.length=nt+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Et=0,B=gt.length;Et<B;Et++){let tt=gt[Et],lt=Math.floor(tt.start/4),dt=Math.ceil(tt.count/4),vt=lt%C.width,Mt=Math.floor(lt/C.width),Ut=dt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,vt,Mt,Ut,ut,Y,at,C.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function se(N,C,Y){let at=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(at=i.TEXTURE_3D);let st=ae(N,C),gt=C.source;e.bindTexture(at,N.__webglTexture,i.TEXTURE0+Y);let nt=n.get(gt);if(gt.version!==nt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ut=jt.getPrimaries(jt.workingColorSpace),Wt=C.colorSpace===De?null:jt.getPrimaries(C.colorSpace),It=C.colorSpace===De||ut===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let J=_(C.image,!1,s.maxTextureSize);J=Ft(C,J);let pt=r.convert(C.format,C.colorSpace),Et=r.convert(C.type),B=S(C.internalFormat,pt,Et,C.normalized,C.colorSpace,C.isVideoTexture);Qt(at,C);let tt,lt=C.mipmaps,dt=C.isVideoTexture!==!0,vt=nt.__version===void 0||st===!0,Mt=gt.dataReady,Ut=M(C,J);if(C.isDepthTexture)B=v(C.format===_i,C.type),vt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,B,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,B,J.width,J.height,0,pt,Et,null));else if(C.isDataTexture)if(lt.length>0){dt&&vt&&e.texStorage2D(i.TEXTURE_2D,Ut,B,lt[0].width,lt[0].height);for(let ut=0,Wt=lt.length;ut<Wt;ut++)tt=lt[ut],dt?Mt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,tt.width,tt.height,pt,Et,tt.data):e.texImage2D(i.TEXTURE_2D,ut,B,tt.width,tt.height,0,pt,Et,tt.data);C.generateMipmaps=!1}else dt?(vt&&e.texStorage2D(i.TEXTURE_2D,Ut,B,J.width,J.height),Mt&&Fe(C,J,pt,Et)):e.texImage2D(i.TEXTURE_2D,0,B,J.width,J.height,0,pt,Et,J.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){dt&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,B,lt[0].width,lt[0].height,J.depth);for(let ut=0,Wt=lt.length;ut<Wt;ut++)if(tt=lt[ut],C.format!==Gn)if(pt!==null)if(dt){if(Mt)if(C.layerUpdates.size>0){let It=$c(tt.width,tt.height,C.format,C.type);for(let St of C.layerUpdates){let $t=tt.data.subarray(St*It/tt.data.BYTES_PER_ELEMENT,(St+1)*It/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,St,tt.width,tt.height,1,pt,$t)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,tt.width,tt.height,J.depth,pt,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,B,tt.width,tt.height,J.depth,0,tt.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,tt.width,tt.height,J.depth,pt,Et,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,B,tt.width,tt.height,J.depth,0,pt,Et,tt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{dt&&vt&&e.texStorage2D(i.TEXTURE_2D,Ut,B,lt[0].width,lt[0].height);for(let ut=0,Wt=lt.length;ut<Wt;ut++)tt=lt[ut],C.format!==Gn?pt!==null?dt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,tt.width,tt.height,pt,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,B,tt.width,tt.height,0,tt.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Mt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,tt.width,tt.height,pt,Et,tt.data):e.texImage2D(i.TEXTURE_2D,ut,B,tt.width,tt.height,0,pt,Et,tt.data)}else if(C.isDataArrayTexture)if(dt){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,B,J.width,J.height,J.depth),Mt)if(C.layerUpdates.size>0){let ut=$c(J.width,J.height,C.format,C.type);for(let Wt of C.layerUpdates){let It=J.data.subarray(Wt*ut/J.data.BYTES_PER_ELEMENT,(Wt+1)*ut/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,J.width,J.height,1,pt,Et,It)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,pt,Et,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,J.width,J.height,J.depth,0,pt,Et,J.data);else if(C.isData3DTexture)dt?(vt&&e.texStorage3D(i.TEXTURE_3D,Ut,B,J.width,J.height,J.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,pt,Et,J.data)):e.texImage3D(i.TEXTURE_3D,0,B,J.width,J.height,J.depth,0,pt,Et,J.data);else if(C.isFramebufferTexture){if(vt)if(dt)e.texStorage2D(i.TEXTURE_2D,Ut,B,J.width,J.height);else{let ut=J.width,Wt=J.height;for(let It=0;It<Ut;It++)e.texImage2D(i.TEXTURE_2D,It,B,ut,Wt,0,pt,Et,null),ut>>=1,Wt>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ut){ut.appendChild(J),m.add(C),ut.onpaint=$t=>{let Ve=$t.changedElements;for(let Kn of m)Ve.includes(Kn.image)&&(Kn.needsUpdate=!0)},ut.requestPaint();return}let Wt;try{Wt=ut.getElementImageDefaultSize(J)}catch($t){if($t.name!=="InvalidStateError")throw $t;ut.requestPaint();return}let It=Math.ceil(Wt.width),St=Math.ceil(Wt.height);if(It===0||St===0)return;(vt||N.__width!==It||N.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,It,St,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=It,N.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:It,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(dt&&vt){let ut=Ot(lt[0]);e.texStorage2D(i.TEXTURE_2D,Ut,B,ut.width,ut.height)}for(let ut=0,Wt=lt.length;ut<Wt;ut++)tt=lt[ut],dt?Mt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,pt,Et,tt):e.texImage2D(i.TEXTURE_2D,ut,B,pt,Et,tt);C.generateMipmaps=!1}else if(dt){if(vt){let ut=Ot(J);e.texStorage2D(i.TEXTURE_2D,Ut,B,ut.width,ut.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Et,J)}else e.texImage2D(i.TEXTURE_2D,0,B,pt,Et,J);b(C)&&C.mipmapsAutoUpdate===!0&&y(at),nt.__version=gt.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function Ye(N,C,Y){if(C.image.length!==6)return;let at=ae(N,C),st=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Y);let gt=n.get(st);if(st.version!==gt.__version||at===!0){e.activeTexture(i.TEXTURE0+Y);let nt=jt.getPrimaries(jt.workingColorSpace),$=C.colorSpace===De?null:jt.getPrimaries(C.colorSpace),J=C.colorSpace===De||nt===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let pt=C.isCompressedTexture||C.image[0].isCompressedTexture,Et=C.image[0]&&C.image[0].isDataTexture,B=[];for(let St=0;St<6;St++)!pt&&!Et?B[St]=_(C.image[St],!0,s.maxCubemapSize):B[St]=Et?C.image[St].image:C.image[St],B[St]=Ft(C,B[St]);let tt=B[0],lt=r.convert(C.format,C.colorSpace),dt=r.convert(C.type),vt=S(C.internalFormat,lt,dt,C.normalized,C.colorSpace),Mt=C.isVideoTexture!==!0,Ut=gt.__version===void 0||at===!0,ut=st.dataReady,Wt=M(C,tt);Qt(i.TEXTURE_CUBE_MAP,C);let It;if(C.isDepthTexture){if(vt=v(C.format===_i,C.type),Ut)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,tt.width,tt.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,vt,tt.width,tt.height,0,lt,dt,null)}else if(pt){Mt&&Ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,vt,tt.width,tt.height);for(let St=0;St<6;St++){It=B[St].mipmaps;for(let $t=0;$t<It.length;$t++){let Ve=It[$t];C.format!==Gn?lt!==null?Mt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,$t,0,0,Ve.width,Ve.height,lt,Ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,$t,vt,Ve.width,Ve.height,0,Ve.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,$t,0,0,Ve.width,Ve.height,lt,dt,Ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,$t,vt,Ve.width,Ve.height,0,lt,dt,Ve.data)}}}else{if(It=C.mipmaps,Mt&&Ut){It.length>0&&Wt++;let St=Ot(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,vt,St.width,St.height)}for(let St=0;St<6;St++)if(Et){Mt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,B[St].width,B[St].height,lt,dt,B[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,vt,B[St].width,B[St].height,0,lt,dt,B[St].data);for(let $t=0;$t<It.length;$t++){let Kn=It[$t].image[St].image;Mt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,$t+1,0,0,Kn.width,Kn.height,lt,dt,Kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,$t+1,vt,Kn.width,Kn.height,0,lt,dt,Kn.data)}}else{Mt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,lt,dt,B[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,vt,lt,dt,B[St]);for(let $t=0;$t<It.length;$t++){let Ve=It[$t];Mt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,$t+1,0,0,lt,dt,Ve.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,$t+1,vt,lt,dt,Ve.image[St])}}}b(C)&&C.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),gt.__version=st.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function le(N,C,Y,at,st,gt){let nt=r.convert(Y.format,Y.colorSpace),$=r.convert(Y.type),J=S(Y.internalFormat,nt,$,Y.normalized,Y.colorSpace),pt=n.get(C),Et=n.get(Y);if(Et.__renderTarget=C,!pt.__hasExternalTextures){let B=Math.max(1,C.width>>gt),tt=Math.max(1,C.height>>gt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,gt,J,B,tt,C.depth,0,nt,$,null):e.texImage2D(st,gt,J,B,tt,0,nt,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),xt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,st,Et.__webglTexture,0,Te(C)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,st,Et.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(N,C,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,N),C.depthBuffer){let at=C.depthTexture,st=at&&at.isDepthTexture?at.type:null,gt=v(C.stencilBuffer,st),nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(C),gt,C.width,C.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(C),gt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,gt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,N)}else{let at=C.textures;for(let st=0;st<at.length;st++){let gt=at[st],nt=r.convert(gt.format,gt.colorSpace),$=r.convert(gt.type),J=S(gt.internalFormat,nt,$,gt.normalized,gt.colorSpace);xt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(C),J,C.width,C.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(C),J,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,J,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(N,C,Y){let at=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(C.depthTexture);st.__renderTarget=C;let gt=at?C.depthTexture.image[0]:C.depthTexture.image;(!st.__webglTexture||gt.width!==C.width||gt.height!==C.height)&&(gt.width=C.width,gt.height=C.height,C.depthTexture.needsUpdate=!0),at?mt(C.depthTexture,0):ct(C.depthTexture,0);let nt=st.__webglTexture,$=Te(C),J=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,pt=C.depthTexture.format===_i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===pi)xt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,J,nt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,pt,J,nt,0);else if(C.depthTexture.format===_i)xt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,J,nt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,pt,J,nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn(N){let C=n.get(N),Y=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let at=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),at){let st=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,at.removeEventListener("dispose",st)};at.addEventListener("dispose",st),C.__depthDisposeCallback=st}C.__boundDepthTexture=at}if(N.depthTexture&&!C.__autoAllocateDepthBuffer)if(Y)for(let at=0;at<6;at++)_e(C.__webglFramebuffer[at],N,at);else N.texture.mipmaps.length>0?_e(C.__webglFramebuffer[0],N,0):_e(C.__webglFramebuffer,N,0);else if(Y){C.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[at]),C.__webglDepthbuffer[at]===void 0)C.__webglDepthbuffer[at]=i.createRenderbuffer(),Ge(C.__webglDepthbuffer[at],N,!1);else{let st=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=C.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,gt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Ge(C.__webglDepthbuffer,N,!1);else{let st=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function un(N,C,Y){let at=n.get(N);C!==void 0&&le(at.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&cn(N)}function xn(N){let C=N.texture,Y=n.get(N),at=n.get(C);N.addEventListener("dispose",I),L(N);let st=N.textures,gt=N.isWebGLCubeRenderTarget===!0,nt=st.length>1;if(nt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=C.version,o.memory.textures++),gt){Y.__webglFramebuffer=[];for(let $=0;$<6;$++)if(C.mipmaps.length>0){Y.__webglFramebuffer[$]=[];for(let J=0;J<C.mipmaps.length;J++)Y.__webglFramebuffer[$][J]=i.createFramebuffer()}else Y.__webglFramebuffer[$]=i.createFramebuffer()}else{if(C.mipmaps.length>0){Y.__webglFramebuffer=[];for(let $=0;$<C.mipmaps.length;$++)Y.__webglFramebuffer[$]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(nt)for(let $=0,J=st.length;$<J;$++){let pt=n.get(st[$]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&xt(N)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let $=0;$<st.length;$++){let J=st[$];Y.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[$]);let pt=r.convert(J.format,J.colorSpace),Et=r.convert(J.type),B=S(J.internalFormat,pt,Et,J.normalized,J.colorSpace,N.isXRRenderTarget===!0),tt=Te(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,B,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,Y.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(Y.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,C);for(let $=0;$<6;$++)if(C.mipmaps.length>0)for(let J=0;J<C.mipmaps.length;J++)le(Y.__webglFramebuffer[$][J],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else le(Y.__webglFramebuffer[$],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);b(C)?y(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(nt){for(let $=0,J=st.length;$<J;$++){let pt=st[$],Et=n.get(pt),B=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(B=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,Et.__webglTexture),Qt(B,pt),le(Y.__webglFramebuffer,N,pt,i.COLOR_ATTACHMENT0+$,B,0),b(pt)&&y(B)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&($=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,at.__webglTexture),Qt($,C),C.mipmaps.length>0)for(let J=0;J<C.mipmaps.length;J++)le(Y.__webglFramebuffer[J],N,C,i.COLOR_ATTACHMENT0,$,J);else le(Y.__webglFramebuffer,N,C,i.COLOR_ATTACHMENT0,$,0);b(C)?y($):C.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&cn(N)}function V(N){let C=N.textures;for(let Y=0,at=C.length;Y<at;Y++){let st=C[Y];if(b(st)&&st.mipmapsAutoUpdate===!0){let gt=E(N),nt=n.get(st).__webglTexture;e.bindTexture(gt,nt),y(gt),e.unbindTexture()}}}let An=[];function Ee(N){if(N.samples>0){if(xt(N)===!1){let C=N.textures,Y=N.width,at=N.height,st=i.COLOR_BUFFER_BIT,gt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=n.get(N),$=C.length>1;if($)for(let pt=0;pt<C.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,nt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let pt=0;pt<C.length;pt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,nt.__webglColorRenderbuffer[pt]);let Et=n.get(C[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,Y,at,0,0,Y,at,st,i.NEAREST),u===!0&&(An.length=0,An.push(i.COLOR_ATTACHMENT0+pt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&An.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,An))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let pt=0;pt<C.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,nt.__webglColorRenderbuffer[pt]);let Et=n.get(C[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&u){let C=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Te(N){return Math.min(s.maxSamples,N.samples)}function xt(N){let C=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ye(N){let C=o.render.frame;c.get(N)!==C&&(c.set(N,C),N.update())}function Ft(N,C){let Y=N.colorSpace,at=N.format,st=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Y!==gs&&Y!==De&&(jt.getTransfer(Y)===me?(at!==Gn||st!==kn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",Y)),C}function Ot(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=ft,this.resetTextureUnits=k,this.getTextureUnits=q,this.setTextureUnits=et,this.setTexture2D=ct,this.setTexture2DArray=rt,this.setTexture3D=ht,this.setTextureCube=mt,this.rebindTextures=un,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=le,this.useMultisampledRTT=xt,this.dispose=O}function Ex(i,t){function e(n,s=De){let r,o=jt.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===ga)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dc)return i.BYTE;if(n===Nc)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===ma)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===oi)return i.HALF_FLOAT;if(n===Oc)return i.ALPHA;if(n===Bc)return i.RGB;if(n===Gn)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===_i)return i.DEPTH_STENCIL;if(n===zc)return i.RED;if(n===va)return i.RED_INTEGER;if(n===ji)return i.RG;if(n===_a)return i.RG_INTEGER;if(n===ya)return i.RGBA_INTEGER;if(n===zr||n===kr||n===Hr||n===Gr)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ma||n===Sa||n===ba||n===wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ea||n===Ta||n===Aa||n===Ra||n===Ca||n===Vr||n===Pa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ea||n===Ta)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Aa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ra)return r.COMPRESSED_R11_EAC;if(n===Ca)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vr)return r.COMPRESSED_RG11_EAC;if(n===Pa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ia||n===La||n===Da||n===Na||n===Fa||n===Ua||n===Oa||n===Ba||n===za||n===ka||n===Ha||n===Ga||n===Va||n===Wa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ia)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===La)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Da)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Na)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ua)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ba)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===za)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ka)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ha)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ga)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Va)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xa||n===qa||n===Ya)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xa)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Za||n===$a||n===Wr||n===Ka)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Za)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ax=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Dr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bn({vertexShader:Tx,fragmentShader:Ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zt(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",u=1,l=null,c=null,m=null,h=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new uu,d={},_=e.getContextAttributes(),b=null,y=null,E=[],S=[],v=new Xt,M=null,L=null,R=new yn;R.viewport=new Zt;let A=new yn;A.viewport=new Zt;let I=[R,A],T=new da,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ct=E[W];return ct===void 0&&(ct=new qs,E[W]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(W){let ct=E[W];return ct===void 0&&(ct=new qs,E[W]=ct),ct.getGripSpace()},this.getHand=function(W){let ct=E[W];return ct===void 0&&(ct=new qs,E[W]=ct),ct.getHandSpace()};function H(W){let ct=S.indexOf(W.inputSource);if(ct===-1)return;let rt=E[ct];rt!==void 0&&(rt.update(W.inputSource,W.frame,l||o),rt.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",z);for(let W=0;W<E.length;W++){let ct=S[W];ct!==null&&(S[W]=null,E[W].disconnect(ct))}D=null,O=null,p.reset();for(let W in d)delete d[W];if(t.setRenderTarget(b),f=null,h=null,m=null,s=null,y=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),L!==null){let W=L.camera;W.fov=L.fov,W.zoom=L.zoom,W.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return m===null&&x&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",F),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,ht=null,mt=null;_.depth&&(mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=_.stencil?_i:pi,ht=_.stencil?Ms:Hn);let Lt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};m=this.getBinding(),h=m.createProjectionLayer(Lt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new Sn(h.textureWidth,h.textureHeight,{format:Gn,type:kn,depthTexture:new si(h.textureWidth,h.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let rt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Sn(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(u),l=null,o=await s.requestReferenceSpace(a),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(W){for(let ct=0;ct<W.removed.length;ct++){let rt=W.removed[ct],ht=S.indexOf(rt);ht>=0&&(S[ht]=null,E[ht].disconnect(rt))}for(let ct=0;ct<W.added.length;ct++){let rt=W.added[ct],ht=S.indexOf(rt);if(ht===-1){for(let Lt=0;Lt<E.length;Lt++)if(Lt>=S.length){S.push(rt),ht=Lt;break}else if(S[Lt]===null){S[Lt]=rt,ht=Lt;break}if(ht===-1)break}let mt=E[ht];mt&&mt.connect(rt)}}function U(W,ct){ct===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ct.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ct=W.near,rt=W.far;p.texture!==null&&(p.depthNear>0&&(ct=p.depthNear),p.depthFar>0&&(rt=p.depthFar)),T.near=A.near=R.near=ct,T.far=A.far=R.far=rt,(D!==T.near||O!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),D=T.near,O=T.far),T.layers.mask=W.layers.mask|6,R.layers.mask=T.layers.mask&-5,A.layers.mask=T.layers.mask&-3;let ht=W.parent,mt=T.cameras;U(T,ht);for(let Lt=0;Lt<mt.length;Lt++)U(mt[Lt],ht);T.projectionMatrix.copy(R.projectionMatrix),T.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&W.isPerspectiveCamera&&(L={camera:W,fov:W.fov,zoom:W.zoom}),k(W,T,ht)};function k(W,ct,rt){rt===null?W.matrix.copy(ct.matrixWorld):(W.matrix.copy(rt.matrixWorld),W.matrix.invert(),W.matrix.multiply(ct.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ct.projectionMatrix),W.projectionMatrixInverse.copy(ct.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Yo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(h===null&&f===null))return u},this.setFoveation=function(W){u=W,h!==null&&(h.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(T)},this.getCameraTexture=function(W){return d[W]};let q=null;function et(W,ct){if(c=ct.getViewerPose(l||o),g=ct,c!==null){let rt=c.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ht=!1;rt.length!==T.cameras.length&&(T.cameras.length=0,ht=!0);for(let Pt=0;Pt<rt.length;Pt++){let Qt=rt[Pt],ae=null;if(f!==null)ae=f.getViewport(Qt);else{let Fe=m.getViewSubImage(h,Qt);ae=Fe.viewport,Pt===0&&(t.setRenderTargetTextures(y,Fe.colorTexture,Fe.depthStencilTexture),t.setRenderTarget(y))}let qt=I[Pt];qt===void 0&&(qt=new yn,qt.layers.enable(Pt),qt.viewport=new Zt,I[Pt]=qt),qt.matrix.fromArray(Qt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Qt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(ae.x,ae.y,ae.width,ae.height),Pt===0&&(T.matrix.copy(qt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ht===!0&&T.cameras.push(qt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){m=n.getBinding();let Pt=m.getDepthInformation(rt[0]);Pt&&Pt.isValid&&Pt.texture&&p.init(Pt,s.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),m=n.getBinding();for(let Pt=0;Pt<rt.length;Pt++){let Qt=rt[Pt].camera;if(Qt){let ae=d[Qt];ae||(ae=new Dr,d[Qt]=ae);let qt=m.getCameraImage(Qt);ae.sourceTexture=qt}}}}for(let rt=0;rt<E.length;rt++){let ht=S[rt],mt=E[rt];ht!==null&&mt!==void 0&&mt.update(ht,ct,l||o)}q&&q(W,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),g=null}let ft=new Nd;ft.setAnimationLoop(et),this.setAnimationLoop=function(W){q=W},this.dispose=function(){}}},Rx=new ce,Wd=new Gt;Wd.set(-1,0,0,0,1,0,0,0,1);function Cx(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,qc(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,_,b,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),m(p,d)):d.isMeshPhongMaterial?(r(p,d),c(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),h(p,d),d.isMeshPhysicalMaterial&&f(p,d,y)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),x(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?u(p,d,_,b):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===rn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===rn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let _=t.get(d),b=_.envMap,y=_.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Wd),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function u(p,d,_,b){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*_,p.scale.value=b*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function m(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function f(p,d,_){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===rn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let _=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Px(i,t,e,n){let s={},r={};function o(_,b){let y=b.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,b){let y=s[_.id];y===void 0&&(g(_),y=u(_),s[_.id]=y,_.addEventListener("dispose",p));let E=b.program;n.updateUBOMapping(_,E);let S=t.render.frame;r[_.id]!==S&&(l(_),r[_.id]=S)}function u(_){let b=i.createBuffer(),y=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(_){let b=s[_.id],y=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,v=y.length;S<v;S++){let M=y[S];if(Array.isArray(M))for(let L=0,R=M.length;L<R;L++)c(M[L],S,L,E);else c(M,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(_,b,y,E){if(h(_,b,y,E)===!0){let S=_.__offset,v=_.value;if(Array.isArray(v)){let M=0;for(let L=0;L<v.length;L++){let R=v[L],A=x(R,!0);m(R,_.__data,M),M+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else m(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function m(_,b,y){typeof _=="number"||typeof _=="boolean"?b[y]=_:_.isMatrix3?(b[y]=_.elements[0],b[y+1]=_.elements[1],b[y+2]=_.elements[2],b[y+3]=0,b[y+4]=_.elements[3],b[y+5]=_.elements[4],b[y+6]=_.elements[5],b[y+7]=0,b[y+8]=_.elements[6],b[y+9]=_.elements[7],b[y+10]=_.elements[8],b[y+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-y),y):_.toArray(b,y)}function h(_,b,y,E){let S=_.value,v=b+"_"+y;if(Array.isArray(S)){E[v]===void 0&&(E[v]=[]);let M=E[v],L=!1;for(let R=0;R<S.length;R++)f(S[R],M,R)===!0&&(L=!0);return L}return f(S,E,v)}function f(_,b,y){if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:ArrayBuffer.isView(_)?b[y]=_.slice():b[y]=_.clone(),!0;{let E=b[y];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return b[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){let b=_.uniforms,y=0,E=16;for(let v=0,M=b.length;v<M;v++){let L=Array.isArray(b[v])?b[v]:[b[v]];for(let R=0,A=L.length;R<A;R++){let I=L[R],T=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(b[v])||Array.isArray(I.value),O=y;for(let F=0,z=T.length;F<z;F++){let U=T[F],k=x(U,D),q=y%E,et=q%k.boundary,ft=q+et;y+=et,ft!==0&&E-ft<k.storage&&(y+=E-ft),F===0&&(O=y),y+=k.storage}let H=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new H((y-O)/Float32Array.BYTES_PER_ELEMENT),I.__offset=O}}let S=y%E;return S>0&&(y+=E-S),_.__size=y,_.__cache={},this}function x(_,b){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let b=_.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:d}}var Ix=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function Lx(){return yi===null&&(yi=new $s(Ix,16,16,ji,oi),yi.name="DFG_LUT",yi.minFilter=sn,yi.magFilter=sn,yi.wrapS=di,yi.wrapT=di,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var rl=class{constructor(t={}){let{canvas:e=id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:f=kn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=f,p=new Set([ya,_a,va]),d=new Set([kn,Hn,tr,Ms,ga,xa]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,v=[],M=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,A=!1,I=null,T=null,D=null,O=null;this._outputColorSpace=Fn;let H=0,F=0,z=null,U=-1,k=null,q=new Zt,et=new Zt,ft=null,W=new re(0),ct=0,rt=e.width,ht=e.height,mt=1,Lt=null,pe=null,Pt=new Zt(0,0,rt,ht),Qt=new Zt(0,0,rt,ht),ae=!1,qt=new xs,Fe=new Jo,se=!1,Ye=!1,le=new ce,Ge=new X,_e=new Zt,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},un=!1;function xn(){return z===null?mt:1}let V=n;function An(P,G){return e.getContext(P,G)}let Ee,Te,xt,ye,Ft,Ot,N,C,Y,at,st,gt,nt,$,J,pt,Et,B,tt,lt,dt,vt,Mt;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:u,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",St,!1),V===null){let G="webgl2";if(V=An(G,P),V===null)throw An(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(P){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Bt("WebGLRenderer: "+P.message),P}function Ut(){Ee=new Vg(V),Ee.init(),dt=new Ex(V,Ee),Te=new Lg(V,Ee,t,dt),xt=new bx(V,Ee),Te.reversedDepthBuffer&&h&&xt.buffers.depth.setReversed(!0),T=V.createFramebuffer(),D=V.createFramebuffer(),O=V.createFramebuffer(),ye=new qg(V),Ft=new cx,Ot=new wx(V,Ee,xt,Ft,Te,dt,ye),N=new Gg(R),C=new Xp(V),vt=new Pg(V,C),Y=new Wg(V,C,ye,vt),at=new Zg(V,Y,C,vt,ye),B=new Yg(V,Te,Ot),J=new Dg(Ft),st=new lx(R,N,Ee,Te,vt,J),gt=new Cx(R,Ft),nt=new hx,$=new xx(Ee),Et=new Cg(R,N,xt,at,g,u),pt=new Sx(R,at,Te),Mt=new Px(V,ye,Te,xt),tt=new Ig(V,Ee,ye),lt=new Xg(V,Ee,ye),ye.programs=st.programs,R.capabilities=Te,R.extensions=Ee,R.properties=Ft,R.renderLists=nt,R.shadowMap=pt,R.state=xt,R.info=ye}x!==kn&&(L=new Kg(x,e.width,e.height,a,s,r));let ut=new hu(R,V);this.xr=ut,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let P=Ee.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ee.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(P){P===void 0||P===mt||(mt=P,this.setSize(rt,ht,!1))},this.getSize=function(P){return P.set(rt,ht)},this.setSize=function(P,G,Q=!0){if(ut.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=P,ht=G,e.width=Math.floor(P*mt),e.height=Math.floor(G*mt),Q===!0&&(e.style.width=P+"px",e.style.height=G+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(rt*mt,ht*mt).floor()},this.setDrawingBufferSize=function(P,G,Q){rt=P,ht=G,mt=Q,e.width=Math.floor(P*Q),e.height=Math.floor(G*Q),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,P,G)},this.setEffects=function(P){if(x===kn){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let G=0;G<P.length;G++)if(P[G].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(q)},this.getViewport=function(P){return P.copy(Pt)},this.setViewport=function(P,G,Q,Z){P.isVector4?Pt.set(P.x,P.y,P.z,P.w):Pt.set(P,G,Q,Z),xt.viewport(q.copy(Pt).multiplyScalar(xn()).round())},this.getScissor=function(P){return P.copy(Qt)},this.setScissor=function(P,G,Q,Z){P.isVector4?Qt.set(P.x,P.y,P.z,P.w):Qt.set(P,G,Q,Z),xt.scissor(et.copy(Qt).multiplyScalar(xn()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(P){xt.setScissorTest(ae=P)},this.setOpaqueSort=function(P){Lt=P},this.setTransparentSort=function(P){pe=P},this.getClearColor=function(P){return P.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(P=!0,G=!0,Q=!0){let Z=0;if(P){let K=!1;if(z!==null){let _t=z.texture.format;K=p.has(_t)}if(K){let _t=z.texture.type,Tt=d.has(_t),yt=Et.getClearColor(),wt=Et.getClearAlpha(),Nt=yt.r,kt=yt.g,te=yt.b;Tt?(_[0]=Nt,_[1]=kt,_[2]=te,_[3]=wt,V.clearBufferuiv(V.COLOR,0,_)):(b[0]=Nt,b[1]=kt,b[2]=te,b[3]=wt,V.clearBufferiv(V.COLOR,0,b))}else Z|=V.COLOR_BUFFER_BIT}G&&(Z|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&V.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),I=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",St,!1),L!==null&&L.dispose(),Et.dispose(),nt.dispose(),$.dispose(),Ot.dispose(),Ft.dispose(),N.dispose(),at.dispose(),Y.dispose(),vt.dispose(),Mt.dispose(),st.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Gu),ut.removeEventListener("sessionend",Vu),ls.stop()};function Wt(P){P.preventDefault(),br("WebGLRenderer: Context Lost."),A=!0}function It(){br("WebGLRenderer: Context Restored."),A=!1;let P=ye.autoReset,G=pt.enabled,Q=pt.autoUpdate,Z=pt.needsUpdate,K=pt.type;Ut(),ye.autoReset=P,pt.enabled=G,pt.autoUpdate=Q,pt.needsUpdate=Z,pt.type=K}function St(P){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function $t(P){let G=P.target;G.removeEventListener("dispose",$t),Ve(G)}function Ve(P){Kn(P),Ft.remove(P)}function Kn(P){let G=Ft.get(P).programs;G!==void 0&&(G.forEach(function(Q){st.releaseProgram(Q)}),(P.isShaderMaterial||P.isNodeMaterial)&&st.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,Q,Z,K,_t){G===null&&(G=cn);let Tt=K.isMesh&&K.matrixWorld.determinantAffine()<0,yt=sp(P,G,Q,Z,K);xt.setMaterial(Z,Tt);let wt=Q.index,Nt=1;if(Z.wireframe===!0){if(wt=Y.getWireframeAttribute(Q),wt===void 0)return;Nt=2}let kt=Q.drawRange,te=Q.attributes.position,Ct=kt.start*Nt,Jt=(kt.start+kt.count)*Nt;_t!==null&&(Ct=Math.max(Ct,_t.start*Nt),Jt=Math.min(Jt,(_t.start+_t.count)*Nt)),wt!==null?(Ct=Math.max(Ct,0),Jt=Math.min(Jt,wt.count)):te!=null&&(Ct=Math.max(Ct,0),Jt=Math.min(Jt,te.count));let Be=Jt-Ct;if(Be<0||Be===1/0)return;vt.setup(K,Z,yt,Q,wt);let Ae,be=tt;if(wt!==null&&(Ae=C.get(wt),be=lt,be.setIndex(Ae)),K.isMesh)Z.wireframe===!0?(xt.setLineWidth(Z.wireframeLinewidth*xn()),be.setMode(V.LINES)):be.setMode(V.TRIANGLES);else if(K.isLine){let hn=Z.linewidth;hn===void 0&&(hn=1),xt.setLineWidth(hn*xn()),K.isLineSegments?be.setMode(V.LINES):K.isLineLoop?be.setMode(V.LINE_LOOP):be.setMode(V.LINE_STRIP)}else K.isPoints?be.setMode(V.POINTS):K.isSprite&&be.setMode(V.TRIANGLES);if(K.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))be.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let hn=K._multiDrawStarts,At=K._multiDrawCounts,vn=K._multiDrawCount,he=wt?C.get(wt).bytesPerElement:1,cs=Ft.get(Z).currentProgram.getUniforms();for(let dn=0;dn<vn;dn++)cs.setValue(V,"_gl_DrawID",dn),be.render(hn[dn]/he,At[dn])}else if(K.isInstancedMesh)be.renderInstances(Ct,Be,K.count);else if(Q.isInstancedBufferGeometry){let hn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,At=Math.min(Q.instanceCount,hn);be.renderInstances(Ct,Be,At)}else be.render(Ct,Be)};function Hu(P,G,Q,Z){I!==null&&P.isNodeMaterial&&I.setObject(Z,P),se===!0&&J.setState(P,Q,!1),P.transparent===!0&&P.side===ge&&P.forceSinglePass===!1?(P.side=rn,P.needsUpdate=!0,pr(P,G,Z),P.side=Ki,P.needsUpdate=!0,pr(P,G,Z),P.side=ge):pr(P,G,Z)}this.compile=function(P,G,Q=null){Q===null&&(Q=P),I!==null&&I.renderStart(P,G,Q),S=$.get(Q),S.init(G),M.push(S),Q.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),P!==Q&&P.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),Ye=this.localClippingEnabled,se=J.init(this.clippingPlanes,Ye),se===!0&&J.setGlobalState(this.clippingPlanes,G),I!==null&&pt.render(S.state.shadowsArray,Q,G);let Z=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let _t=K.material;if(_t)if(Array.isArray(_t))for(let Tt=0;Tt<_t.length;Tt++){let yt=_t[Tt];Hu(yt,Q,G,K),Z.add(yt)}else Hu(_t,Q,G,K),Z.add(_t)}),S=M.pop(),I!==null&&I.renderEnd(),Z},this.compileAsync=function(P,G,Q=null){let Z=this.compile(P,G,Q);return new Promise(K=>{function _t(){if(Z.forEach(function(Tt){let wt=Ft.get(Tt).currentProgram;(wt===void 0||wt.isReady())&&Z.delete(Tt)}),Z.size===0){K(P);return}setTimeout(_t,10)}Ee.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let zl=null;function np(P){zl&&zl(P)}function Gu(){ls.stop()}function Vu(){ls.start()}let ls=new Nd;ls.setAnimationLoop(np),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(P){zl=P,ut.setAnimationLoop(P),P===null?ls.stop():ls.start()},ut.addEventListener("sessionstart",Gu),ut.addEventListener("sessionend",Vu),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I!==null&&I.renderStart(P,G);let Q=ut.enabled===!0&&ut.isPresenting===!0,Z=L!==null&&(z===null||Q)&&L.begin(R,z);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(G),G=ut.getCamera()),P.isScene===!0&&P.onBeforeRender(R,P,G,z),S=$.get(P,M.length),S.init(G),S.state.textureUnits=Ot.getTextureUnits(),M.push(S),le.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Fe.setFromArrayCamera(G):qt.setFromProjectionMatrix(le,qn,G.reversedDepth),Ye=this.localClippingEnabled,se=J.init(this.clippingPlanes,Ye),E=nt.get(P,v.length),E.init(),v.push(E),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Tt=R.xr.getDepthSensingMesh();Tt!==null&&kl(Tt,G,-1/0,R.sortObjects)}kl(P,G,0,R.sortObjects),E.finish(),I!==null&&I.updateLights(S.state.lightsArray),R.sortObjects===!0&&E.sort(Lt,pe),un=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,un&&Et.addToRenderList(E,P),this.info.autoReset===!0&&this.info.reset(),se===!0&&J.beginShadows();let K=S.state.shadowsArray;if(pt.render(K,P,G),se===!0&&J.endShadows(),(Z&&L.hasRenderPass())===!1){let Tt=E.opaque,yt=E.transmissive;if(S.setupLights(),G.isArrayCamera){let wt=G.cameras;if(yt.length>0)for(let Nt=0,kt=wt.length;Nt<kt;Nt++){let te=wt[Nt];Xu(Tt,yt,P,te)}un&&Et.render(P);for(let Nt=0,kt=wt.length;Nt<kt;Nt++){let te=wt[Nt];Wu(E,P,te,te.viewport)}}else yt.length>0&&Xu(Tt,yt,P,G),un&&Et.render(P),Wu(E,P,G)}z!==null&&F===0&&(Ot.updateMultisampleRenderTarget(z),Ot.updateRenderTargetMipmap(z)),Z&&L.end(R),P.isScene===!0&&P.onAfterRender(R,P,G),vt.resetDefaultState(),U=-1,k=null,M.pop(),M.length>0?(S=M[M.length-1],Ot.setTextureUnits(S.state.textureUnits),se===!0&&J.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,I!==null&&I.renderEnd()};function kl(P,G,Q,Z){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)Q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)S.pushLight(P),P.castShadow&&S.pushShadow(P);else if(P.isSprite){let Tt=G.isArrayCamera?Fe:qt;if(!P.frustumCulled||P.intersectsFrustum(Tt)){Z&&_e.setFromMatrixPosition(P.matrixWorld).applyMatrix4(le);let yt=at.update(P),wt=P.material;wt.visible&&E.push(P,yt,wt,Q,_e.z,null,G)}}else if(P.isMesh||P.isLine||P.isPoints){let Tt=G.isArrayCamera?Fe:qt;if(!P.frustumCulled||P.intersectsFrustum(Tt)){let yt=at.update(P),wt=P.material;if(Z&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),_e.copy(P.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),_e.copy(yt.boundingSphere.center)),_e.applyMatrix4(P.matrixWorld).applyMatrix4(le)),Array.isArray(wt)){let Nt=yt.groups;for(let kt=0,te=Nt.length;kt<te;kt++){let Ct=Nt[kt],Jt=wt[Ct.materialIndex];Jt&&Jt.visible&&E.push(P,yt,Jt,Q,_e.z,Ct,G)}}else wt.visible&&E.push(P,yt,wt,Q,_e.z,null,G)}}}let _t=P.children;for(let Tt=0,yt=_t.length;Tt<yt;Tt++)kl(_t[Tt],G,Q,Z)}function Wu(P,G,Q,Z){let{opaque:K,transmissive:_t,transparent:Tt}=P;S.setupLightsView(Q),se===!0&&J.setGlobalState(R.clippingPlanes,Q),Z&&xt.viewport(q.copy(Z)),K.length>0&&oo(K,G,Q),_t.length>0&&oo(_t,G,Q),Tt.length>0&&oo(Tt,G,Q),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Xu(P,G,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){let Ct=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new Sn(1,1,{generateMipmaps:!0,type:Ct?oi:kn,minFilter:Ue,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let _t=S.state.transmissionRenderTarget[Z.id],Tt=Z.viewport||q;_t.setSize(Tt.z*R.transmissionResolutionScale,Tt.w*R.transmissionResolutionScale);let yt=R.getRenderTarget(),wt=R.getActiveCubeFace(),Nt=R.getActiveMipmapLevel();R.setRenderTarget(_t),R.getClearColor(W),ct=R.getClearAlpha(),ct<1&&R.setClearColor(16777215,.5),R.clear(),un&&Et.render(Q);let kt=R.toneMapping;R.toneMapping=vi;let te=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),se===!0&&J.setGlobalState(R.clippingPlanes,Z),oo(P,Q,Z),Ot.updateMultisampleRenderTarget(_t),Ot.updateRenderTargetMipmap(_t),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let Jt=0,Be=G.length;Jt<Be;Jt++){let Ae=G[Jt],{object:be,geometry:hn,material:At,group:vn}=Ae;if(At.side===ge&&be.layers.test(Z.layers)){let he=At.side;At.side=rn,At.needsUpdate=!0,qu(be,Q,Z,hn,At,vn),At.side=he,At.needsUpdate=!0,Ct=!0}}Ct===!0&&(Ot.updateMultisampleRenderTarget(_t),Ot.updateRenderTargetMipmap(_t))}R.setRenderTarget(yt,wt,Nt),R.setClearColor(W,ct),te!==void 0&&(Z.viewport=te),R.toneMapping=kt}function oo(P,G,Q){let Z=G.isScene===!0?G.overrideMaterial:null;for(let K=0,_t=P.length;K<_t;K++){let Tt=P[K],{object:yt,geometry:wt,group:Nt}=Tt,kt=Tt.material;kt.allowOverride===!0&&Z!==null&&(kt=Z),yt.layers.test(Q.layers)&&qu(yt,G,Q,wt,kt,Nt)}}function qu(P,G,Q,Z,K,_t){I!==null&&K.isNodeMaterial&&I.setObject(P,K),P.onBeforeRender(R,G,Q,Z,K,_t),P.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(R,G,Q,Z,P,_t),K.transparent===!0&&K.side===ge&&K.forceSinglePass===!1?(K.side=rn,K.needsUpdate=!0,R.renderBufferDirect(Q,G,Z,K,P,_t),K.side=Ki,K.needsUpdate=!0,R.renderBufferDirect(Q,G,Z,K,P,_t),K.side=ge):R.renderBufferDirect(Q,G,Z,K,P,_t),P.onAfterRender(R,G,Q,Z,K,_t)}function Yu(P){let G=0;for(let Q of P)Q.texture!==null&&G++;return G}function pr(P,G,Q){G.isScene!==!0&&(G=cn);let Z=Ft.get(P),K=S.state.lights,_t=S.state.shadowsArray,Tt=K.state.version,yt=st.getParameters(P,K.state,_t,G,Q,S.state.lightProbeGridArray),wt=st.getProgramCacheKey(yt),Nt=Z.programs;Z.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?G.environment:null,Z.fog=G.fog;let kt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;Z.envMap=N.get(P.envMap||Z.environment,kt),Z.envMapRotation=Z.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,Nt===void 0&&(P.addEventListener("dispose",$t),Nt=new Map,Z.programs=Nt,Z.programVariants=new Map);let te=Nt.get(wt);if(te!==void 0){if(Z.currentProgram===te&&Z.lightsStateVersion===Tt)return $u(P,yt),te}else yt.uniforms=st.getUniforms(P),I!==null&&P.isNodeMaterial&&I.build(P,Q,yt),P.onBeforeCompile(yt,R),te=st.acquireProgram(yt,wt),Nt.set(wt,te),Z.uniforms=yt.uniforms;let Ct=Z.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ct.clippingPlanes=J.uniform),$u(P,yt),Z.needsLights=op(P),Z.lightsStateVersion=Tt,Z.needsLights&&(Ct.ambientLightColor.value=K.state.ambient,Ct.sunLights.value=K.state.sun,Ct.sunLightShadows.value=K.state.sunShadow,Ct.directionalLights.value=K.state.directional,Ct.directionalLightShadows.value=K.state.directionalShadow,Ct.spotLights.value=K.state.spot,Ct.spotLightShadows.value=K.state.spotShadow,Ct.rectAreaLights.value=K.state.rectArea,Ct.ltc_1.value=K.state.rectAreaLTC1,Ct.ltc_2.value=K.state.rectAreaLTC2,Ct.pointLights.value=K.state.point,Ct.pointLightShadows.value=K.state.pointShadow,Ct.hemisphereLights.value=K.state.hemi,Ct.sunShadowMatrix.value=K.state.sunShadowMatrix,Ct.sunShadowCascade.value=K.state.sunShadowCascade,Ct.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ct.spotLightMatrix.value=K.state.spotLightMatrix,Ct.spotLightMap.value=K.state.spotLightMap,Ct.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.numLightProbeGrids=Yu(S.state.lightProbeGridArray),Z.currentProgram=te,Z.uniformsList=null,te}function ip(P,G,Q,Z,K){let _t=Ft.get(P),Tt=_t.currentProgram.id+","+Z+","+K,yt=_t.programVariants.get(Tt);return yt===void 0?(yt=pr(P,G,Q),_t.programVariants.set(Tt,yt)):(_t.currentProgram=yt,_t.uniformsList=null,_t.outputColorSpace=Z,_t.toneMapping=K),yt}function Zu(P){if(P.uniformsList===null){let G=P.currentProgram.getUniforms();P.uniformsList=er.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function $u(P,G){let Q=Ft.get(P);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function sp(P,G,Q,Z,K){G.isScene!==!0&&(G=cn),Ot.resetTextureUnits();let _t=G.fog,Tt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?G.environment:null,yt=z===null?R.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:jt.workingColorSpace,wt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Nt=N.get(Z.envMap||Tt,wt),kt=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,te=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ct=!!Q.morphAttributes.position,Jt=!!Q.morphAttributes.normal,Be=!!Q.morphAttributes.color,Ae=vi;Z.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ae=R.toneMapping);let be=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,hn=be!==void 0?be.length:0,At=Ft.get(Z),vn=S.state.lights;if(se===!0&&(Ye===!0||P!==k)){let Ce=P===k&&Z.id===U;J.setState(Z,P,Ce)}let he=!1,cs=!1;Z.version===At.__version?At.needsLights&&At.lightsStateVersion!==vn.state.version||K.isBatchedMesh&&At.batching===!1||!K.isBatchedMesh&&At.batching===!0||K.isBatchedMesh&&At.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&At.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&At.instancing===!1||!K.isInstancedMesh&&At.instancing===!0||K.isSkinnedMesh&&At.skinning===!1||!K.isSkinnedMesh&&At.skinning===!0||K.isInstancedMesh&&At.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&At.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&At.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&At.instancingMorph===!1&&K.morphTexture!==null||At.envMap!==Nt||Z.fog===!0&&At.fog!==_t||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==J.numPlanes||At.numIntersection!==J.numIntersection)||At.vertexAlphas!==kt||At.vertexTangents!==te||At.morphTargets!==Ct||At.morphNormals!==Jt||At.morphColors!==Be||At.morphTargetsCount!==hn||At.numLightProbeGrids!==Yu(S.state.lightProbeGridArray)?he=!0:(At.outputColorSpace!==yt||At.toneMapping!==Ae)&&(cs=!0):(he=!0,At.__version=Z.version);let dn=At.currentProgram;(he===!0||cs===!0)&&(dn=cs===!0?ip(Z,G,K,yt,Ae):pr(Z,G,K),I&&Z.isNodeMaterial&&I.onUpdateProgram(Z,dn,At));let ao=!1,zi=!1,us=!1,oe=dn.getUniforms(),Je=At.uniforms;if(xt.useProgram(dn.program)&&(ao=!0,zi=!0,us=!0),Z.id!==U&&(U=Z.id,zi=!0),ao||k!==P){xt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),oe.setValue(V,"projectionMatrix",P.projectionMatrix),oe.setValue(V,"viewMatrix",P.matrixWorldInverse);let Ze=oe.map.cameraPosition;Ze!==void 0&&Ze.setValue(V,Ge.setFromMatrixPosition(P.matrixWorld)),Te.logarithmicDepthBuffer&&oe.setValue(V,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&oe.setValue(V,"isOrthographic",P.isOrthographicCamera===!0),k!==P&&(k=P,zi=!0,us=!0)}if(At.needsLights&&(vn.state.sunShadowMap.length>0&&oe.setValue(V,"sunShadowMap",vn.state.sunShadowMap,Ot),vn.state.directionalShadowMap.length>0&&oe.setValue(V,"directionalShadowMap",vn.state.directionalShadowMap,Ot),vn.state.spotShadowMap.length>0&&oe.setValue(V,"spotShadowMap",vn.state.spotShadowMap,Ot),vn.state.pointShadowMap.length>0&&oe.setValue(V,"pointShadowMap",vn.state.pointShadowMap,Ot)),K.isSkinnedMesh){oe.setOptional(V,K,"bindMatrix"),oe.setOptional(V,K,"bindMatrixInverse");let Ce=K.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),oe.setValue(V,"boneTexture",Ce.boneTexture,Ot))}K.isBatchedMesh&&(oe.setOptional(V,K,"batchingTexture"),oe.setValue(V,"batchingTexture",K._matricesTexture,Ot),oe.setOptional(V,K,"batchingIdTexture"),oe.setValue(V,"batchingIdTexture",K._indirectTexture,Ot),oe.setOptional(V,K,"batchingColorTexture"),K._colorsTexture!==null&&oe.setValue(V,"batchingColorTexture",K._colorsTexture,Ot));let Jn=Q.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&B.update(K,Q,dn),(zi||At.receiveShadow!==K.receiveShadow)&&(At.receiveShadow=K.receiveShadow,oe.setValue(V,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&G.environment!==null&&(Je.envMapIntensity.value=G.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=Lx()),zi){if(oe.setValue(V,"toneMappingExposure",R.toneMappingExposure),At.needsLights&&rp(Je,us),_t&&Z.fog===!0&&gt.refreshFogUniforms(Je,_t),gt.refreshMaterialUniforms(Je,Z,mt,ht,S.state.transmissionRenderTarget[P.id]),At.needsLights&&At.numLightProbeGrids>0){let Ce=y,Ze=0;for(let ci of S.state.lightProbeGridArray)ci.texture!==null&&(Ce.textures[Ze]=ci.texture,Ce.min[Ze]=ci.boundingBox.min,Ce.max[Ze]=ci.boundingBox.max,Ce.resolution[Ze]=ci.resolution,Ce.intensity[Ze]=ci.intensity,Ze++);for(let ci in Ce)Ce[ci].length=Ze;Je.probesSH.value=Ce.textures,Je.probesMin.value=Ce.min,Je.probesMax.value=Ce.max,Je.probesResolution.value=Ce.resolution,Je.probesIntensity.value=Ce.intensity}er.upload(V,Zu(At),Je,Ot)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(er.upload(V,Zu(At),Je,Ot),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&oe.setValue(V,"center",K.center),oe.setValue(V,"modelViewMatrix",K.modelViewMatrix),oe.setValue(V,"normalMatrix",K.normalMatrix),oe.setValue(V,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let Ce=Z.uniformsGroups;for(let Ze=0,ci=Ce.length;Ze<ci;Ze++){let Ju=Ce[Ze];Mt.update(Ju,dn),Mt.bind(Ju,dn)}}return dn}function rp(P,G){P.ambientLightColor.needsUpdate=G,P.sunLights.needsUpdate=G,P.sunLightShadows.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function op(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(P,G,Q){let Z=Ft.get(P);Z.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ft.get(P.texture).__webglTexture=G,Ft.get(P.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,G){let Q=Ft.get(P);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(P,G=0,Q=0){z=P,H=G,F=Q;let Z=null,K=!1,_t=!1;if(P){let yt=Ft.get(P);if(yt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(V.FRAMEBUFFER,yt.__webglFramebuffer),q.copy(P.viewport),et.copy(P.scissor),ft=P.scissorTest,xt.viewport(q),xt.scissor(et),xt.setScissorTest(ft),U=-1;return}else if(yt.__webglFramebuffer===void 0)Ot.setupRenderTarget(P);else if(yt.__hasExternalTextures)Ot.rebindTextures(P,Ft.get(P.texture).__webglTexture,Ft.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let kt=P.depthTexture;if(yt.__boundDepthTexture!==kt){if(kt!==null&&Ft.has(kt)&&(P.width!==kt.image.width||P.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(P)}}let wt=P.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(_t=!0);let Nt=Ft.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Nt[G])?Z=Nt[G][Q]:Z=Nt[G],K=!0):P.samples>0&&Ot.useMultisampledRTT(P)===!1?Z=Ft.get(P).__webglMultisampledFramebuffer:Array.isArray(Nt)?Z=Nt[Q]:Z=Nt,q.copy(P.viewport),et.copy(P.scissor),ft=P.scissorTest}else q.copy(Pt).multiplyScalar(mt).round(),et.copy(Qt).multiplyScalar(mt).round(),ft=ae;if(Q!==0&&(Z=T),xt.bindFramebuffer(V.FRAMEBUFFER,Z)&&xt.drawBuffers(P,Z),xt.viewport(q),xt.scissor(et),xt.setScissorTest(ft),K){let yt=Ft.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,yt.__webglTexture,Q)}else if(_t){let yt=G;for(let wt=0;wt<P.textures.length;wt++){let Nt=Ft.get(P.textures[wt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+wt,Nt.__webglTexture,Q,yt)}}else if(P!==null&&Q!==0){let yt=Ft.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,yt.__webglTexture,Q)}U=-1};function Ku(P){let G=Ft.get(P);return(G.__readFormat!==P.format||G.__readType!==P.type)&&(G.__readFormat=P.format,G.__readType=P.type,G.__formatReadable=Te.textureFormatReadable(P.format),G.__typeReadable=Te.textureTypeReadable(P.type)),G}this.readRenderTargetPixels=function(P,G,Q,Z,K,_t,Tt,yt=0){if(!(P&&P.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ft.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Tt!==void 0&&(wt=wt[Tt]),Array.isArray(wt)&&(wt=wt[0]),wt){let Nt=xt.getBoundFramebuffer(V.READ_FRAMEBUFFER);xt.bindFramebuffer(V.READ_FRAMEBUFFER,wt);try{let kt=P.textures[yt],te=kt.format,Ct=kt.type;P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+yt);let Jt=Ku(kt);if(Jt.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-Z&&Q>=0&&Q<=P.height-K&&V.readPixels(G,Q,Z,K,dt.convert(te),dt.convert(Ct),_t)}finally{xt.bindFramebuffer(V.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(P,G,Q,Z,K,_t,Tt,yt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ft.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Tt!==void 0&&(wt=wt[Tt]),Array.isArray(wt)&&(wt=wt[0]),wt)if(G>=0&&G<=P.width-Z&&Q>=0&&Q<=P.height-K){let Nt=xt.getBoundFramebuffer(V.READ_FRAMEBUFFER);xt.bindFramebuffer(V.READ_FRAMEBUFFER,wt);let kt=P.textures[yt],te=kt.format,Ct=kt.type;P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+yt);let Jt=Ku(kt);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Be),V.bufferData(V.PIXEL_PACK_BUFFER,_t.byteLength,V.STREAM_READ),V.readPixels(G,Q,Z,K,dt.convert(te),dt.convert(Ct),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(V.READ_FRAMEBUFFER,Nt);let Ae=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await rd(V,Ae,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Be),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,_t),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Be),V.deleteSync(Ae),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,G=null,Q=0){let Z=Math.pow(2,-Q),K=Math.floor(P.image.width*Z),_t=Math.floor(P.image.height*Z),Tt=G!==null?G.x:0,yt=G!==null?G.y:0;Ot.setTexture2D(P,0),xt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,Q,0,0,Tt,yt,K,_t),xt.unbindTexture()},this.copyTextureToTexture=function(P,G,Q=null,Z=null,K=0,_t=0){let Tt,yt,wt,Nt,kt,te,Ct,Jt,Be,Ae=P.isCompressedTexture?P.mipmaps[_t]:P.image;if(Q!==null)Tt=Q.max.x-Q.min.x,yt=Q.max.y-Q.min.y,wt=Q.isBox3?Q.max.z-Q.min.z:1,Nt=Q.min.x,kt=Q.min.y,te=Q.isBox3?Q.min.z:0;else{let oe=Math.pow(2,-K);Tt=Math.floor(P.width*oe),yt=Math.floor(P.height*oe),P.isDataArrayTexture?wt=Ae.depth:P.isData3DTexture?wt=Math.floor(Ae.depth*oe):wt=1,Nt=0,kt=0,te=0}Z!==null?(Ct=Z.x,Jt=Z.y,Be=Z.z):(Ct=0,Jt=0,Be=0);let be=dt.convert(G.format),hn=dt.convert(G.type),At;G.isData3DTexture?(Ot.setTexture3D(G,0),At=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ot.setTexture2DArray(G,0),At=V.TEXTURE_2D_ARRAY):(Ot.setTexture2D(G,0),At=V.TEXTURE_2D),xt.activeTexture(V.TEXTURE0),xt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),xt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),xt.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let vn=xt.getParameter(V.UNPACK_ROW_LENGTH),he=xt.getParameter(V.UNPACK_IMAGE_HEIGHT),cs=xt.getParameter(V.UNPACK_SKIP_PIXELS),dn=xt.getParameter(V.UNPACK_SKIP_ROWS),ao=xt.getParameter(V.UNPACK_SKIP_IMAGES);xt.pixelStorei(V.UNPACK_ROW_LENGTH,Ae.width),xt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ae.height),xt.pixelStorei(V.UNPACK_SKIP_PIXELS,Nt),xt.pixelStorei(V.UNPACK_SKIP_ROWS,kt),xt.pixelStorei(V.UNPACK_SKIP_IMAGES,te);let zi=P.isDataArrayTexture||P.isData3DTexture,us=G.isDataArrayTexture||G.isData3DTexture;if(P.isDepthTexture){let oe=Ft.get(P),Je=Ft.get(G),Jn=Ft.get(oe.__renderTarget),Ce=Ft.get(Je.__renderTarget);xt.bindFramebuffer(V.READ_FRAMEBUFFER,Jn.__webglFramebuffer),xt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ze=0;Ze<wt;Ze++)zi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ft.get(P).__webglTexture,K,te+Ze),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ft.get(G).__webglTexture,_t,Be+Ze)),V.blitFramebuffer(Nt,kt,Nt+Tt,kt+yt,Ct,Jt,Ct+Tt,Jt+yt,V.DEPTH_BUFFER_BIT,V.NEAREST);xt.bindFramebuffer(V.READ_FRAMEBUFFER,null),xt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(K!==0||P.isRenderTargetTexture||Ft.has(P)){let oe=Ft.get(P),Je=Ft.get(G);xt.bindFramebuffer(V.READ_FRAMEBUFFER,D),xt.bindFramebuffer(V.DRAW_FRAMEBUFFER,O);for(let Jn=0;Jn<wt;Jn++)zi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,oe.__webglTexture,K,te+Jn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,oe.__webglTexture,K),us?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Je.__webglTexture,_t,Be+Jn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Je.__webglTexture,_t),K!==0?V.blitFramebuffer(Nt,kt,Nt+Tt,kt+yt,Ct,Jt,Ct+Tt,Jt+yt,V.COLOR_BUFFER_BIT,V.NEAREST):us?V.copyTexSubImage3D(At,_t,Ct,Jt,Be+Jn,Nt,kt,Tt,yt):V.copyTexSubImage2D(At,_t,Ct,Jt,Nt,kt,Tt,yt);xt.bindFramebuffer(V.READ_FRAMEBUFFER,null),xt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else us?P.isDataTexture||P.isData3DTexture?V.texSubImage3D(At,_t,Ct,Jt,Be,Tt,yt,wt,be,hn,Ae.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(At,_t,Ct,Jt,Be,Ae.width,Ae.height,wt,be,Ae.data):V.texSubImage3D(At,_t,Ct,Jt,Be,Tt,yt,wt,be,hn,Ae):P.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,_t,Ct,Jt,Tt,yt,be,hn,Ae.data):P.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,_t,Ct,Jt,Ae.width,Ae.height,be,Ae.data):V.texSubImage2D(V.TEXTURE_2D,_t,Ct,Jt,Tt,yt,be,hn,Ae);xt.pixelStorei(V.UNPACK_ROW_LENGTH,vn),xt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,he),xt.pixelStorei(V.UNPACK_SKIP_PIXELS,cs),xt.pixelStorei(V.UNPACK_SKIP_ROWS,dn),xt.pixelStorei(V.UNPACK_SKIP_IMAGES,ao),_t===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&V.generateMipmap(At),xt.unbindTexture()},this.initRenderTarget=function(P){Ft.get(P).__webglFramebuffer===void 0&&Ot.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ot.setTextureCube(P,0):P.isData3DTexture?Ot.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ot.setTexture2DArray(P,0):Ot.setTexture2D(P,0),xt.unbindTexture()},this.resetState=function(){H=0,F=0,z=null,xt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var wn=`
precision highp float;
uniform float uRise;      // 0 \u8EBA\u5728\u7EB8\u4E0A\uFF0C1 \u7AD9\u8D77\u6765
uniform float uFrame;     // \u6CB8\u817E\u5E27\u53F7\uFF0C\u4E00\u79D2\u8DF3\u516B\u6B21
uniform vec2  uRes;       // \u753B\u5E03\u50CF\u7D20
uniform float uPx;        // \u4E00\u4E2A\u201C\u8BBE\u8BA1\u50CF\u7D20\u201D\u7B49\u4E8E\u591A\u5C11\u753B\u5E03\u50CF\u7D20
const float KX = .36, KY = .27;   // \u7EB8\u4E0A\u659C\u753B\u6CD5\uFF1A\u8D8A\u9760\u540E\u8D8A\u5F80\u53F3\u4E0A
float backOut(float t){ t = clamp(t,0.,1.); float s = 1.35; float u = t-1.; return 1. + (s+1.)*u*u*u + s*u*u; }
// k.x \u8D77\u8EAB\u5148\u540E\uFF080 \u5148 1 \u540E\uFF09\uFF0Czb \u8FD9\u4EF6\u4E1C\u897F\u811A\u4E0B\u90A3\u6761\u6298\u7EBF\u7684 z
vec3 rise(vec3 p, float delay, float zb){
  float r0 = uRise*1.7 - delay*.7, r = clamp(r0, 0., 1.);
  float e = r*r*(3.-2.*r);
  float ov = max(r0-1.,0.); float a = (e + .085*sin(ov*24.)*exp(-ov*7.5))*1.5707963;   // \u7ACB\u76F4\u4EE5\u540E\u50CF\u5F39\u7C27\u7247\u4E00\u6837\u6643\u4E24\u4E0B
  float d = backOut(clamp((r-.26)/.50, 0., 1.));                      // \u6298\u5230\u4E00\u534A\uFF0C\u539A\u5EA6\u624D\u6491\u5F00
  float bz = smoothstep(0.,1.,r);
  vec3 Y = vec3(0., sin(a), -cos(a));
  vec3 N = vec3(0., cos(a),  sin(a));
  float z = p.z - zb;
  vec3 Z = (1.-d)*(vec3(-KX,0.,0.) - KY*Y) + mix(.05, 1., d)*N;
  vec3 base = vec3(p.x - KX*zb*(1.-bz), 0., mix(KY*zb, zb, bz));
  return base + p.y*Y + z*Z + N*(1.-d)*(.32+.05*max(zb,0.));   // \u8EBA\u7740\u65F6\u9760\u524D\u7684\u538B\u5728\u4E0A\u9762
}
`,Vn=`
uniform sampler2D uNoise;   // R \u4E91\u72B6  G \u7B14\u89E6  B \u7EB8\u7C92  A \u7EC6\u70B9
`,Xd=`
${wn}
uniform mat4 uShadowM;
#ifdef DYN
uniform vec2 uObj;          // \u8D77\u8EAB\u5148\u540E\u3001\u6298\u7EBF z
#endif
attribute vec3 color;
attribute vec4 aK;          // \u8D77\u8EAB\u5148\u540E\u3001\u6298\u7EBF z\u3001\u624B\u7ED8\u6697\u5904\u3001\u4EAE\u7A97
attribute vec2 aUv;
varying vec3 vC, vN, vW, vL;
varying vec4 vK, vS;
varying vec2 vUv2;
void main(){
  vec4 w = modelMatrix*vec4(position,1.);
  vL = w.xyz;
  vec2 o = aK.xy;
  #ifdef DYN
  o = uObj; vL = position*1.6;
  #endif
  w.xyz = rise(w.xyz, o.x, o.y);
  vW = w.xyz; vC = color; vK = aK; vUv2 = aUv;
  vN = normalize(mat3(modelMatrix)*normal);
  vS = uShadowM*w;
  gl_Position = projectionMatrix*viewMatrix*w;
}`,qd=`
uniform sampler2D uShadow;
uniform sampler2D uDecal;
uniform vec3 uInk, uPaper;
uniform float uPaint;       // \u4E0A\u8272\uFF1A0 \u767D\u7EB8\uFF0C1 \u753B\u5B8C
uniform float uNight;       // \u591C\u8272
uniform vec4 uLamp[4];      // \u706F\uFF1A\u4F4D\u7F6E\u3001\u534A\u5F84\uFF080 \u4E0D\u4EAE\uFF09
uniform vec3 uMoon;
uniform float uHatch, uFlash;
uniform float uShadowOn, uDrawn;
float nz(vec2 p){ return texture2D(uNoise, p).r; }

// \u6392\u7EBF\uFF1A\u6CBF\u56FA\u5B9A\u659C\u9762\u5207\u7269\u4F53\uFF0C\u7EBF\u5C31\u7C98\u5728\u7269\u4F53\u4E0A\uFF1B\u95F4\u8DDD\u6309\u5C4F\u5E55\u50CF\u7D20\u6311\u6863\uFF0C\u8FDC\u8FD1\u4E00\u6837\u5BC6
float hatch(vec3 p, vec3 dir, float dens, float amt){
  float s = dot(p, dir);
  float fw = max(fwidth(s), 1e-5);
  float want = uPx*dens*fw;
  float lv = log2(want); float f0 = exp2(floor(lv)); float bl = fract(lv);
  vec2 q = vec2(dot(p, vec3(dir.y,-dir.x,dir.z*.3)), s);
  float wob = (nz(q*.045 + uFrame*.37)-.5)*.9;
  float brk = texture2D(uNoise, vec2(q.x*.12, q.y*.021) + uFrame*.113).g;
  float a = abs(fract(s/(f0*2.)+wob*.35)-.5)*2.*(f0*2.)/fw*.5;
  float b = abs(fract(s/(f0*2.)+wob*.35+.5)-.5)*2.*(f0*2.)/fw*.5;
  float w = uPx*(.55+amt*1.5)*(.55+brk*.95);
  float la = 1.-smoothstep(w-.8, w+.8, a);
  float lb = (1.-smoothstep(w-.8, w+.8, b))*(1.-smoothstep(.35,.95,bl));
  return max(la, lb)*step(.2,brk+amt*.35);
}
float shadowAt(vec4 s, float bias){
  if(uShadowOn<.5) return 0.;
  vec3 q = s.xyz/s.w*.5+.5;
  if(q.x<.002||q.y<.002||q.x>.998||q.y>.998||q.z>1.) return 0.;
  vec2 j = (vec2(nz(q.xy*3.1+uFrame*.21), nz(q.yx*3.7+uFrame*.17))-.5)*.006;
  float v = 0.; vec2 e = vec2(.0007,0.);
  v += step(texture2D(uShadow,q.xy+j+e.xy).r+bias, q.z);
  v += step(texture2D(uShadow,q.xy+j-e.xy).r+bias, q.z);
  v += step(texture2D(uShadow,q.xy+j+e.yx).r+bias, q.z);
  v += step(texture2D(uShadow,q.xy+j-e.yx).r+bias, q.z);
  return smoothstep(.3,.7,v*.25);
}
float lampAt(vec3 w, vec3 n, float j){
  float m = 0.;
  for(int i=0;i<4;i++){
    vec4 L = uLamp[i]; if(L.w<.01) continue;
    vec3 d = L.xyz-w; float r = length(d);
    float f = 1.-smoothstep(L.w-.12, L.w+.02, r + j*.9);
    m = max(m, f*smoothstep(-.12,.02,dot(n,d/r)));
  }
  return m;
}
vec3 grain(vec3 c){
  vec2 g = gl_FragCoord.xy/uPx;
  float a = texture2D(uNoise, g/300.).b, b = texture2D(uNoise, g/900.).r;
  return c*(1.-(a-.5)*.11-(b-.5)*.07);
}
vec3 nightTint(vec3 c){ float l = dot(c,vec3(.3,.55,.15)); return mix(c, mix(vec3(l),c,.7)*vec3(.44,.64,.65)+vec3(.0,.012,.016), uNight); }
`,Yd=`
${wn}
${Vn}
${qd}
varying vec3 vC, vN, vW, vL;
varying vec4 vK, vS;
varying vec2 vUv2;
#ifdef CLIP
uniform float uClipY;
#endif
void main(){
  #ifdef CLIP
  if(vW.y>uClipY) discard;
  #endif
  vec3 n = normalize(vN);
  float j = nz(vL.xy*.16+vL.z*.11+uFrame*.07)-.5;
  float j2 = texture2D(uNoise, vec2(vL.x+vL.z,vL.y)*.11).g-.5;
  float ndl = dot(n, uMoon);
  float up = smoothstep(.55,1.,uRise);
  float sh = shadowAt(vS, .0022);
  float lit = smoothstep(.0,.09, ndl + (j+j2)*.16)*(1.-sh);
  float lamp = lampAt(vW, n, j)*uNight;
  float D = max((1.-lit)*.62*mix(.55,1.,up), 0.) + vK.z*.75;
  D *= mix(1.,.45,lamp);
  vec3 base = vC;
  // \u5370\u5728\u8868\u9762\u4E0A\u7684\u5B57\u548C\u56FE
  float dc = 0.;
  if(vUv2.x>-.5){ dc = texture2D(uDecal, vUv2).r*smoothstep(0.,.08,(uDrawn-.72)*3.6-(vL.x*.05+.3)+(nz(vL.xy*.9)-.5)*.3); }
  vec3 c = nightTint(base);
  c = mix(c, base, lamp*.96);
  c = mix(c, base, vK.w);
  c *= mix(1., .80, smoothstep(.42,.5,D+j*.1)*(1.-vK.w));
  // \u4E0A\u8272\u50CF\u6C34\u5F69\u6F2B\u4E0A\u6765\uFF0C\u8FB9\u4E0A\u79EF\u4E00\u9053\u6DF1\u7684
  float front = uPaint*21. - (vL.y + 5.) + (nz(vL.xz*.09+vL.y*.07)-.5)*5.;
  #ifdef DYN
  front = uPaint*17.-2.;
  #endif
  float pm = smoothstep(0.,.12,front);
  c = mix(uPaper, c, pm);
  c = mix(c, uInk, .35*pm*(1.-smoothstep(0.,.5,front)));
  c = mix(c, uInk, dc);
  float h1 = hatch(vL, vec3(.62,.70,.35), 6.2, smoothstep(.3,1.,D)*.8)*smoothstep(.34,.40,D+j*.16);
  float h2 = hatch(vL, vec3(-.55,.72,.42), 7.0, .35)*smoothstep(.80,.86,D+j*.16);
  float hk = max(h1,h2)*uHatch*(1.-vK.w);
  c = mix(c, uInk, hk*.86);
  if(uFlash>.5) c = mix(uPaper*1.06, uInk, max(dc, hk*.86));
  gl_FragColor = vec4(grain(c),1.);
}`,Zd=`
${wn}
${Vn}
#ifdef DYN
uniform vec2 uObj;
#endif
uniform float uHullPx, uHullBack;
attribute vec4 aK;
varying vec3 vL;
void main(){
  vec4 w = modelMatrix*vec4(position,1.);
  vec3 n = normalize(mat3(modelMatrix)*normal);
  vec2 o = aK.xy;
  #ifdef DYN
  o = uObj;
  #endif
  vL = w.xyz;
  vec3 a = rise(w.xyz, o.x, o.y), b = rise(w.xyz+n*.02, o.x, o.y);
  vec4 ca = projectionMatrix*viewMatrix*vec4(a,1.), cb = projectionMatrix*viewMatrix*vec4(b,1.);
  vec2 d = cb.xy/cb.w-ca.xy/ca.w; d *= uRes; float l = length(d); d = l>1e-6? d/l : vec2(0.);
  float nn = textureLod(uNoise, w.xy*.31+w.z*.17+uFrame*.23, 0.).r;
  float px = uHullPx*uPx*(.55+nn*.95)*clamp(pow(13./ca.w,.35),.55,1.9);
  ca.xy += d*px*2./uRes*ca.w;
  float hb=uHullBack;
  #ifdef DYN
  hb=min(hb,.04);
  #endif
  float ew=ca.w+hb; ca.z=(projectionMatrix[2][2]*(-ew)+projectionMatrix[3][2])/ew*ca.w;
  gl_Position = ca;
}`,$d=`
precision highp float;
uniform vec3 uInk; uniform float uHullShow;
varying vec3 vL;
void main(){ if(uHullShow<.01) discard; gl_FragColor = vec4(uInk,1.); }`,Kd=`
${wn}
${Vn}
uniform float uDraw;        // 0..1 \u753B\u5230\u54EA\u4E86
uniform float uBoil, uMis, uWide, uBias;
#ifdef DYN
uniform vec2 uObj;
#endif
attribute vec3 iA, iB;
attribute vec4 iP;          // \u7B14\u753B\u5185\u8D77\u6B62\u957F\u5EA6\u3001\u603B\u957F\u3001\u79CD\u5B50
attribute vec4 iQ;          // \u7C97\u7EC6\u3001\u8D77\u8EAB\u5148\u540E\u3001\u6298\u7EBF z\u3001\u591C\u91CC\u53D8\u767D
attribute vec3 iT;          // \u8D77\u7B14\u3001\u6536\u7B14\u3001\u53E6\u4E00\u5934\u7684\u8D77\u8EAB\u5148\u540E
varying float vS, vU, vPxW, vChalk, vSeed;
#ifdef CLIP
varying float vWy;
#endif
float n1(float x, float s){ return textureLod(uNoise, vec2(x*.071, s), 0.).r-.5; }
void main(){
  float q = clamp((uDraw-iT.x)/max(iT.y-iT.x,1e-5),0.,1.);
  vec4 bad = vec4(2.,2.,2.,1.);
  float lim = q*iP.z;
  if(q<=0.||iP.x>lim){ gl_Position = bad; return; }
  #ifdef DYN
  vec4 a = projectionMatrix*viewMatrix*vec4(rise((modelMatrix*vec4(iA,1.)).xyz,uObj.x,uObj.y),1.);
  vec4 b = projectionMatrix*viewMatrix*vec4(rise((modelMatrix*vec4(iB,1.)).xyz,uObj.x,uObj.y),1.);
  #else
  vec4 a = projectionMatrix*viewMatrix*vec4(rise(iA,iQ.y,iQ.z),1.);
  vec4 b = projectionMatrix*viewMatrix*vec4(rise(iB,iT.z,iQ.z),1.);
  #endif
  float nr = .12;
  if(a.w<nr&&b.w<nr){ gl_Position = bad; return; }
  float ta=0., tb=1.;
  if(a.w<nr) ta=(nr-a.w)/(b.w-a.w); if(b.w<nr) tb=(nr-a.w)/(b.w-a.w);
  vec4 a2=mix(a,b,ta), b2=mix(a,b,tb);
  vec2 sa=a2.xy/a2.w*uRes*.5, sb=b2.xy/b2.w*uRes*.5;
  vec2 d=sb-sa; float L=max(length(d),.001); d/=L; vec2 nn=vec2(-d.y,d.x);
  float seed=iP.w;
  // \u8D77\u7B14\u6536\u7B14\u90FD\u591A\u51FA\u53BB\u4E00\u70B9\uFF0C\u50CF\u624B\u5FEB\u753B\u8FC7\u4E86\u5934
  float os=0.,oe=0.;
  if(iP.x<=.0001) os=uPx*(1.5+5.*fract(seed*7.31));
  if(iP.y>=iP.z-.0001) oe=uPx*(1.5+6.*fract(seed*3.17));
  float len01=(iP.y-iP.x)/iP.z;
  float t=position.x;
  float tEnd=min(1., (lim-iP.x)/max(iP.y-iP.x,1e-5));
  t=mix(-os/L, tEnd<1.?tEnd:1.+oe/L, t);
  float u=mix(iP.x,iP.y,clamp(mix(ta,tb,t),-.2,1.2));
  float amp=min(uPx*2.6, L/len01*.022+uPx*.25);
  float wob=n1(u*1.6+seed*31., seed*5.7)*2.2 + n1(u*4.3+seed*11., seed*9.1+uFrame*.173)*uBoil*1.5;
  float e=u/iP.z;
  float press=.38+.62*smoothstep(-.02,.10,e)*(1.-smoothstep(.86,1.04,e));
  #ifdef CORD
  press=1.;
  #endif
  press*=.72+.75*(n1(u*2.1+seed*3., seed*2.3+uFrame*.091)+.5);
  float s2=mix(a2.w,b2.w,.5);
  float wd=iQ.x*uWide*uPx*press*clamp(pow(13./s2,.38),.45,2.2);
  wd=max(wd,.9);
  float pad=1.;
  vec2 p=mix(sa,sb,t)+nn*(wob*amp+position.y*(wd*.5+pad))+vec2(1.5,-1.2)*uPx*uMis;
  float tc=t*a2.w/max(b2.w+t*(a2.w-b2.w),1e-4);
  vec4 c=mix(a2,b2,clamp(tc,0.,1.));
  // \u5F80\u955C\u5934\u65B9\u5411\u632A\u51E0\u5398\u7C73\uFF08\u4E16\u754C\u5355\u4F4D\uFF09\uFF0C\u7EBF\u5C31\u538B\u5728\u81EA\u5DF1\u7684\u9762\u4E0A\uFF0C\u53C8\u4E0D\u4F1A\u7A7F\u5230\u524D\u9762\u7684\u4E1C\u897F\u5916\u5934
  float ew=max(c.w-uBias,.05); float zz=(projectionMatrix[2][2]*(-ew)+projectionMatrix[3][2])/ew*c.w;
  gl_Position=vec4(p/(uRes*.5)*c.w,zz,c.w);
  #ifdef CLIP
  vWy=(modelMatrix*vec4(mix(iA,iB,clamp(t,0.,1.)),1.)).y;
  #endif
  vS=position.y*(wd*.5+pad); vPxW=wd*.5; vU=u; vChalk=iQ.w; vSeed=seed;
}`,Jd=`
precision highp float;
uniform vec3 uInk, uChalk; uniform float uNight, uFrame, uLineA; uniform sampler2D uNoise;
varying float vS, vU, vPxW, vChalk, vSeed;
#ifdef CLIP
varying float vWy; uniform float uClipY;
#endif
void main(){
  #ifdef CLIP
  if(vWy>uClipY) discard;
  #endif
  float g=texture2D(uNoise, vec2(vU*.35+vSeed, vS*.03+uFrame*.13)).g;
  float r=vPxW*(.82+g*.36);
  float a=1.-smoothstep(r-.7,r+.7,abs(vS));
  gl_FragColor=vec4(mix(uInk,uChalk,vChalk*uNight), a*uLineA);
}`,jd=`
${wn}
uniform mat4 uShadowM; uniform float uFold, uCrease;
varying vec3 vW; varying vec2 vP; varying vec4 vS;
void main(){
  vec2 p=position.xy;          // x \u6A2A\u5411\uFF0Cy \u6CBF\u7EB8\u5F80\u4E0A\uFF08\u8857\u9762\u5904\u7B49\u4E8E -z\uFF09
  float a=uFold*1.5707963;
  float over=p.y-uCrease, R=.9;
  vec3 w=vec3(p.x,0.,-p.y);
  if(over>0.){
    float arc=min(over, R*a), th=a>1e-4?arc/R:0.;
    vec3 c=vec3(p.x, a>1e-4?R*(1.-cos(th)):0., -uCrease-(a>1e-4?R*sin(th):over));
    float rest=a>1e-4?max(over-R*a,0.):0.;
    w=c+rest*vec3(0.,sin(a),-cos(a));
  }
  vW=w; vP=p; vS=uShadowM*vec4(w,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,Qd=`
${wn}
${Vn}
${qd}
uniform vec3 uSky, uSky2, uSnow;
uniform float uFold, uCrease, uFlood, uSwirl, uTime;
uniform vec4 uEdge;     // \u5DE6 \u53F3 \u8FD1\u8FB9 \u4E0A\u8FB9
varying vec3 vW; varying vec2 vP; varying vec4 vS;
void main(){
  // \u6495\u8FC7\u7684\u7EB8\u8FB9
  float en=(nz(vP*.05)-.5)*1.1+(nz(vP*.31)-.5)*.28;
  float e=min(min(vP.x-uEdge.x,uEdge.y-vP.x),min(vP.y+uEdge.z,uEdge.w-vP.y))+en;
  if(e<0.) discard;
  float j=nz(vP*.13+uFrame*.05)-.5;
  bool sky=vP.y>uCrease+.7;
  float sh=shadowAt(vS,.003);
  vec3 c=uPaper;
  // \u58A8\u4ECE\u6298\u75D5\u5F80\u4E24\u5934\u6F2B
  float dist=sky? (vP.y-uCrease)*.55 : (uCrease-vP.y)*1.35;
  float fr=uFlood*(sky?124.:50.)-11.-dist-abs(vP.x)*.12+(nz(vP*.035)-.5)*9.+(nz(vP*.16)-.5)*2.4;
  float fm=smoothstep(0.,.10,fr);
  float rim=fm*(1.-smoothstep(0.,.9,fr));
  if(sky){
    // \u591C\u7A7A\uFF1A\u5927\u7B14\u6392\u7EBF\u7ED5\u7740\u5C4B\u9876\u7684\u6F0F\u6597\u8F6C
    vec2 q=vP-vec2(0.,uCrease+13.); float r=length(q)+1e-3, an=atan(q.y,q.x);
    float band=textureLod(uNoise,vec2(an*.31830988+r*.012, r*.021)+uTime*.0012*uSwirl,0.).r+ .35*textureLod(uNoise,vec2(an*.6366197, r*.06),1.).r;
    band=mix(nz(q*.028+3.)*1.0+.18, band, smoothstep(4.,15.,r));
    vec3 s=mix(uSky,uSky2,smoothstep(.70,.715,band+(nz(vP*.4)-.5)*.05));
    float fw=max(fwidth(r),1e-4); float per=.95; float ln=abs(fract((r+an*.45359)/per+ (nz(q*.03)-.5)*1.3)-.5)*per/fw;
    float bk=textureLod(uNoise, vec2(an*2.2281692, r*.043)+uFrame*.05,1.).g;
    float hl=(1.-smoothstep(uPx*.6,uPx*1.7,ln))*step(.56,bk)*smoothstep(2.,9.,r)*smoothstep(1.2,.4,fw*per*4.);
    s=mix(s,uSky2*1.24,hl*.75*uNight);
    // \u6708\u4EAE\uFF1A\u4E00\u5757\u6CA1\u6CBE\u58A8\u7684\u7EB8
    vec2 mq=vP-vec2(11.9,uCrease+9.6); float mr=length(mq)+(nz(mq*.13+uFrame*.03)-.5)*.35, mw=fwidth(vP.x)*1.2;
    float md=length(mq-vec2(.75,.45))+(nz(mq*.2)-.5)*.3;
    vec3 mc=mix(uPaper,uPaper*vec3(.62,.76,.74),smoothstep(1.75,1.75+mw,md));
    mc=mix(mc,uInk,.8*smoothstep(1.7,1.8,md)*hatch(vec3(vP,0.),vec3(.62,.70,0.),6.,.4));
    s=mix(s,mc,smoothstep(1.95+mw,1.95-mw,mr)); s=mix(s,uInk,smoothstep(uPx*1.6*mw,uPx*.6*mw,abs(mr-1.95)));
    c=mix(c,s,fm);
  } else {
    float lamp=lampAt(vW,vec3(0.,1.,0.),j*1.2)*uNight;
    vec3 g=mix(uSnow, uSnow*vec3(.52,.70,.70), uNight);
    g=mix(g,uPaper,lamp);
    c=mix(c,g,fm);
    float far=smoothstep(3.,-9.,vW.z+j*3.);
    float D=sh*.62*uHatch+far*.12*uNight*(1.-lamp);
    D*=1.-lamp*.25;
    c*=1.-.16*step(.4,D)*fm;
    vec3 hp=vec3(vP.x,vP.y,0.);
    float h=hatch(hp,vec3(.80,.52,0.),6.4,.45)*smoothstep(.34,.4,D+j*.12);
    c=mix(c,uInk,h*.82*uHatch);
  }
  // \u6298\u75D5
  float cr=1.-smoothstep(.0,.55,abs(vP.y-uCrease-.45)); c*=1.-.14*cr*smoothstep(0.,.15,uFold)*(1.-uNight*.4);
  if(sky) c*=1.-.07*sin(uFold*3.14159)*(1.-fm);
  c=mix(c,uInk,rim*.45);
  // \u7EB8\u8FB9\u9732\u51FA\u767D\u82AF
  c=mix(c,uPaper*1.03,(1.-smoothstep(.10,.16,e))*.95);
  gl_FragColor=vec4(grain(c),1.);
}`;function Ie(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function tf(i=256){let t=Ie(7),e=new Uint8Array(i*i*4),n=(g,x)=>{let p=new Float32Array(g*x).map(()=>t());return(d,_)=>{let b=d/i*g,y=_/i*x,E=Math.floor(b),S=Math.floor(y),v=b-E,M=y-S;v=v*v*(3-2*v),M=M*M*(3-2*M);let L=p[S%x*g+E%g],R=p[S%x*g+(E+1)%g],A=p[(S+1)%x*g+E%g],I=p[(S+1)%x*g+(E+1)%g];return(L+(R-L)*v)*(1-M)+(A+(I-A)*v)*M}},s=[n(6,6),n(13,13),n(29,29),n(61,61)],r=[.5,.27,.15,.08],o=n(9,90),a=n(22,128),u=n(128,128),l=n(40,90),c=new Float32Array(i*i),m=9,h=-9;for(let g=0;g<i;g++)for(let x=0;x<i;x++){let p=0;s.forEach((d,_)=>p+=d(x,g)*r[_]),c[g*i+x]=p,m=Math.min(m,p),h=Math.max(h,p)}for(let g=0;g<i;g++)for(let x=0;x<i;x++){let p=(g*i+x)*4;e[p]=(c[g*i+x]-m)/(h-m)*255,e[p+1]=(o(x,g)*.55+a(x,g)*.45)*255,e[p+2]=(t()*.45+u(x,g)*.3+l(x,g)*.25)*255,e[p+3]=t()*255}let f=new $s(e,i,i,Gn);return f.wrapS=f.wrapT=Vs,f.magFilter=sn,f.minFilter=Ue,f.generateMipmaps=!0,f.needsUpdate=!0,f}function ef(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d"),n=Ie(21),s={};e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.fillStyle=e.strokeStyle="#fff",e.textBaseline="middle",e.textAlign="center";let r=(u,l,c,m,h,f)=>{e.save(),e.beginPath(),e.rect(l,c,m,h),e.clip(),e.translate(l,c),f(m,h),e.restore(),s[u]=[(l+2)/1024,1-(c+h-2)/1024,(l+m-2)/1024,1-(c+2)/1024]},o=(u,l,c,m,h)=>{e.lineWidth=h,e.lineCap="round",e.beginPath(),e.moveTo(u,l);let f=6;for(let g=1;g<=f;g++){let x=g/f;e.lineTo(u+(c-u)*x+(n()-.5)*3,l+(m-l)*x+(n()-.5)*3)}e.stroke()};r("sign",0,0,640,256,(u,l)=>{e.font="236px Bao",e.fillText("\u62A5\u9986",u/2+4,l/2+10,u-40)}),r("vert",640,0,160,440,(u,l)=>{e.font="150px Bao","\u591C\u73ED".split("").forEach((c,m)=>e.fillText(c,u/2,118+m*200))}),r("clock",800,0,224,224,u=>{let l=u/2;for(let c=0;c<12;c++){let m=c/12*6.2832,h=c%3?84:70;o(l+Math.sin(m)*h,l-Math.cos(m)*h,l+Math.sin(m)*96,l-Math.cos(m)*96,c%3?7:13)}}),r("news",0,256,512,512,(u,l)=>{e.font="92px Bao",e.fillText("\u591C\u73ED\u65B0\u95FB",u/2,62,u-40),o(16,118,u-16,118,8),o(16,130,u-16,130,3),e.strokeRect(24,156,200,150),e.lineWidth=5;for(let c=0;c<16;c++)o(30+c*12,300,60+c*12-c%5*9,200+c*37%60,5);for(let c=0;c<2;c++)for(let m=0;m<13;m++){let h=c?252:24,f=(c?162:330)+m*26;if(f>l-14)break;o(h,f,h+(m%5===4?110:c?232:200),f,9)}}),r("small",512,440,256,128,(u,l)=>{e.font="74px Bao",e.fillText("\u9001\u62A5",u/2,l/2+4)}),["\u4E00","\u4E8C","\u4E09"].forEach((u,l)=>r("n"+(l+1),640+l*60,940,60,80,(c,m)=>{e.font="56px Bao",e.fillText(u,c/2,m/2+2)})),["\u5934\u6761","\u4F01\u9E45","\u767E\u5BB6"].forEach((u,l)=>r("pf"+l,512+l*170,772,168,84,(c,m)=>{e.font="78px Bao",e.fillText(u,c/2,m/2+3,c-10)})),r("coin",850,850,170,150,(u,l)=>{e.font="104px Bao",e.fillText("5\u5143",u/2,l/2+4,u-8)}),r("manual",512,860,330,80,(u,l)=>{e.font="50px Bao",e.fillText("\u6CA1\u6709\u81EA\u52A8\u53D1\u5E03",u/2,l/2+2,u-24)}),r("stripe",768,440,256,256,(u,l)=>{for(let c=0;c<4;c++)e.fillRect(c*64,0,32,l)}),r("shadeA",512,570,256,200,(u,l)=>{e.beginPath(),e.ellipse(92,128,44,40,0,0,7),e.fill(),e.beginPath(),e.moveTo(34,104),e.lineTo(150,100),e.lineTo(96,44),e.fill(),e.beginPath(),e.ellipse(92,210,62,54,0,0,7),e.fill(),[[178,178,60,22],[184,156,52,20],[174,134,62,20],[186,114,44,18]].forEach(c=>e.fillRect(...c))}),r("machine",0,770,512,254,(u,l)=>{e.fillRect(40,190,430,64),e.fillRect(70,90,30,120),e.fillRect(400,70,34,140),[[160,130,56],[276,130,56],[218,60,34]].forEach(([c,m,h])=>{e.beginPath(),e.arc(c,m,h,0,7),e.lineWidth=16,e.stroke(),o(c-h,m,c+h,m,7),o(c,m-h,c,m+h,7)}),o(300,74,420,96,9),o(330,186,480,150,10)});let a=new Qe(t);return a.anisotropy=4,a.generateMipmaps=!0,a.minFilter=Ue,a.colorSpace=De,{tex:a,box:s}}var xe=i=>[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],$r=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Zr=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],ll=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],du=i=>Math.hypot(...i)||1e-9,sr=i=>{let t=du(i);return[i[0]/t,i[1]/t,i[2]/t]},Si=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],ue=class i{constructor(t=1){this.R=Ie(t),this.flat=this.buf(),this.round=this.buf(),this.lines=[],this.delay=0,this.zb=0,this.rank=1,this.jit=.05,this.dark=0,this.chalk=0}buf(){return{p:[],n:[],c:[],k:[],u:[]}}j(t,e=this.jit){return t+(this.R()-.5)*2*e}with(t,e){let n={};for(let s in t)n[s]=this[s],this[s]=t[s];return e(),Object.assign(this,n),this}vert(t,e,n,s,r,o,a){t.p.push(...e),t.n.push(...n),t.c.push(...s),t.k.push(this.delayAt?this.delayAt(e):this.delay,this.zb,r,o),t.u.push(...a||[-1,-1])}tri(t,e,n,s,r={}){let o=r.n||sr(ll($r(e,t),$r(n,t))),a=u=>(r.dark?Array.isArray(r.dark)?r.dark[u]:r.dark:0)+this.dark;[t,e,n].forEach((u,l)=>this.vert(this.flat,u,o,s,a(l),r.win||0,r.uv&&r.uv[l]))}quad(t,e,n,s,r,o={}){let a=o.dark,u=o.uv&&(o.uv.length===4&&typeof o.uv[0]=="number"?[[o.uv[0],o.uv[1]],[o.uv[2],o.uv[1]],[o.uv[2],o.uv[3]],[o.uv[0],o.uv[3]]]:o.uv),l=Array.isArray(a)?a:[a||0,a||0,a||0,a||0];this.tri(t,e,n,r,{...o,dark:[l[0],l[1],l[2]],uv:u&&[u[0],u[1],u[2]]}),this.tri(t,n,s,r,{...o,dark:[l[0],l[2],l[3]],uv:u&&[u[0],u[2],u[3]]})}line(t,e=2,n={}){this.lines.push({pts:t,w:e,dl:this.delayAt?t.map(this.delayAt):null,delay:this.delay,zb:this.zb,chalk:n.chalk??this.chalk,rank:n.rank??this.rank})}loop(t,e,n){this.line([...t,t[0]],e,n)}box(t,e,n,s,r,o,a,u={}){let l=u.top??1,c=u.lean??0,m=u.jit??this.jit,h=[];for(let d of[0,1])for(let[_,b]of[[-1,1],[1,1],[1,-1],[-1,-1]]){let y=d?l:1;h.push([this.j(t+_*s/2*y+d*c,m),e+d*r+(d?this.j(0,m):0),this.j(n+b*o/2*y,m)])}if(u.rot){let d=Math.cos(u.rot),_=Math.sin(u.rot);h.forEach(b=>{let y=b[0]-t,E=b[2]-n;b[0]=t+y*d+E*_,b[2]=n-y*_+E*d})}let f=u.cols||{},g=u.lw??2.4,x=u.dark||0,p=u.grime??0;if(this.quad(h[0],h[1],h[5],h[4],f.f||a,{dark:[x+p,x+p,x,x],uv:u.uvF}),this.quad(h[1],h[2],h[6],h[5],f.r||a,{dark:[x+p,x+p,x,x],uv:u.uvR}),this.quad(h[3],h[0],h[4],h[7],f.l||a,{dark:[x+p,x+p,x,x],uv:u.uvL}),this.quad(h[2],h[3],h[7],h[6],f.b||a,{dark:x}),u.noTop||this.quad(h[4],h[5],h[6],h[7],f.t||a,{dark:x,uv:u.uvT}),u.noBottom||this.quad(h[3],h[2],h[1],h[0],f.b||a,{dark:x+.3}),g){let d=u.edges||"all";this.loop([h[0],h[1],h[5],h[4]],g),this.line([h[5],h[6],h[7],h[4]],g*.85),this.line([h[1],h[2],h[6]],g*.85),this.line([h[0],h[3],h[7]],g*.7),this.line([h[2],h[3]],g*.6)}return h}poly(t,e,n={}){let s=n.uv;for(let r=1;r<t.length-1;r++)this.tri(t[0],t[r],t[r+1],e,{...n,uv:s&&[s[0],s[r],s[r+1]]});n.lw&&this.loop(t,n.lw)}prism(t,e,n,s,r={}){let o=r.jit??this.jit,a=t.map(([c,m])=>[this.j(c,o),this.j(m,o),n]),u=a.map(c=>[this.j(c[0],o*.5),c[1],e]);this.poly(a,s,{uv:r.uv}),this.poly([...u].reverse(),r.back||s),a.forEach((c,m)=>{let h=(m+1)%a.length;this.quad(u[m],u[h],a[h],c,r.sides&&r.sides[m]||r.side||s,{dark:r.sideDark||0})});let l=r.lw??2.4;return l&&(this.loop(a,l),this.loop(u,l*.7),a.forEach((c,m)=>this.line([c,u[m]],l*.8))),[a,u]}panel(t,e,n,s,r,o,a={}){let u=a.jit??this.jit*.7,l=sr(ll(e,n)),c=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([m,h])=>Zr(Zr(Zr(t,e,this.j(m*s/2,u)),n,this.j(h*r/2,u)),l,a.off??.02));return this.quad(c[0],c[1],c[2],c[3],o,{win:a.win,uv:a.uv,dark:a.dark}),a.lw!==0&&this.loop(c,a.lw??2),c}lathe(t,e,n,s,r,o,a={}){let u=a.hull===!1?this.flat:this.round,l=a.sx??1,c=a.sz??1,m=a.m,h=(x,p,d)=>{let _=[x*Math.cos(d)*l,p,x*Math.sin(d)*c];return m&&(_=m(_)),[_[0]+t,_[1]+e,_[2]+n]},f=s.map((x,p)=>{let d=s[Math.max(0,p-1)],_=s[Math.min(s.length-1,p+1)];return sr([_[1]-d[1],-(_[0]-d[0]),0])}),g=(x,p)=>{let d=[f[x][0]*Math.cos(p),f[x][1],f[x][0]*Math.sin(p)];return m&&(d=m(d)),sr(d)};for(let x=0;x<s.length-1;x++)for(let p=0;p<r;p++){let d=p/r*6.283185,_=(p+1)/r*6.283185,[b,y]=s[x],[E,S]=s[x+1],v=h(b,y,d),M=h(b,y,_),L=h(E,S,_),R=h(E,S,d),A=a.colAt?a.colAt(x,p):o,I=(a.dark||0)+this.dark,T=a.flip,D=[[v,g(x,d)],[R,g(x+1,d)],[L,g(x+1,_)],[v,g(x,d)],[L,g(x+1,_)],[M,g(x,_)]];(T?[0,2,1,3,5,4]:[0,1,2,3,4,5]).forEach(H=>{let F=D[H],z=T?F[1].map(U=>-U):F[1];this.vert(u,F[0],z,A,I,a.win||0)})}(a.rings||[]).forEach(([x,p])=>{let d=[],_=this.R()*6;for(let b=0;b<=22;b++)d.push(h(s[x][0],s[x][1],_+b/22*6.6));this.line(d,p)})}ball(t,e,n,s,r,o={}){let a=o.n||7,u=[];for(let l=0;l<=a;l++){let c=-Math.PI/2+l/a*Math.PI;u.push([Math.cos(c)*s,Math.sin(c)*s*(o.sy??1)])}this.lathe(t,e,n,u,o.seg||12,r,o)}tube(t,e,n,s={}){let r=s.seg||7,o=s.hull===!1?this.flat:this.round,a=[],u=[0,0,1];t.forEach((l,c)=>{let m=sr($r(t[Math.min(c+1,t.length-1)],t[Math.max(c-1,0)]));Math.abs(m[2])>.9&&(u=[0,1,0]);let h=sr(ll(m,u)),f=ll(h,m),g=[],x=Array.isArray(e)?e[0]+(e[1]-e[0])*c/(t.length-1):e;for(let p=0;p<r;p++){let d=p/r*6.283185,_=Zr([h[0]*Math.cos(d),h[1]*Math.cos(d),h[2]*Math.cos(d)],f,Math.sin(d));g.push([Zr(l,_,x),_])}a.push(g)});for(let l=0;l<a.length-1;l++)for(let c=0;c<r;c++){let m=(c+1)%r,h=a[l][c],f=a[l][m],g=a[l+1][m],x=a[l+1][c];[h,g,f,h,x,g].forEach(p=>this.vert(o,p[0],p[1],n,(s.dark||0)+this.dark,0))}}geometry(t){let e=this[t],n=new ze,s=(r,o)=>new Le(new Float32Array(r),o);return n.setAttribute("position",s(e.p,3)),n.setAttribute("normal",s(e.n,3)),n.setAttribute("color",s(e.c,3)),n.setAttribute("aK",s(e.k,4)),n.setAttribute("aUv",s(e.u,2)),n}merged(){let t=new i;for(let e of["p","n","c","k","u"])t.flat[e]=[...this.flat[e],...this.round[e]];return t.geometry("flat")}};function an(i,{penSpeed:t=1,seg:e=7,order:n=!0}={}){let s=Ie(99),r=.36,o=.27,a=(S,v)=>[S[0]-r*S[2],S[1]-o*S[2]],u=i.map(S=>{let v=0,M=[0];for(let L=1;L<S.pts.length;L++)v+=du($r(S.pts[L],S.pts[L-1])),M.push(v);return{...S,acc:M,total:Math.max(v,1e-4),seed:s()}});if(n){let S=[],v=[...new Set(u.map(L=>L.rank))].sort((L,R)=>L-R),M=[-14,0];for(let L of v){let R=u.filter(A=>A.rank===L);for(;R.length;){let A=0,I=1e9,T=!1;R.forEach((O,H)=>{let F=a(O.pts[0]),z=a(O.pts[O.pts.length-1]),U=Math.hypot(F[0]-M[0],F[1]-M[1]),k=Math.hypot(z[0]-M[0],z[1]-M[1]);U<I&&(I=U,A=H,T=!1),k<I&&(I=k,A=H,T=!0)});let D=R.splice(A,1)[0];if(T){D.pts=[...D.pts].reverse(),D.dl=D.dl&&[...D.dl].reverse();let O=[0],H=0;for(let F=1;F<D.pts.length;F++)H+=du($r(D.pts[F],D.pts[F-1])),O.push(H);D.acc=O}M=a(D.pts[D.pts.length-1]),S.push(D)}}u=S}let l=S=>S<=0?1:S===1?3:S===2?9:20,c=0,m=[];u.forEach(S=>{let v=Math.pow(S.total,.75)+.12;m.push([c,c+v]),c+=v/l(S.rank)});let h=Math.max(...m.map(S=>S[1])),f=[],g=[],x=[],p=[],d=[];u.forEach((S,v)=>{for(let M=0;M<S.pts.length-1;M++)f.push(...S.pts[M]),g.push(...S.pts[M+1]),x.push(S.acc[M],S.acc[M+1],S.total,S.seed),p.push(S.w,S.dl?S.dl[M]:S.delay,S.zb,S.chalk),d.push(m[v][0]/h,m[v][1]/h,S.dl?S.dl[M+1]:S.delay)});let _=new ri,b=[],y=[];for(let S=0;S<=e;S++)b.push(S/e,-1,0,S/e,1,0);for(let S=0;S<e;S++){let v=S*2;y.push(v,v+2,v+1,v+1,v+2,v+3)}_.setAttribute("position",new je(b,3)),_.setIndex(y);let E=(S,v,M)=>_.setAttribute(S,new On(new Float32Array(v),M));return E("iA",f,3),E("iB",g,3),E("iP",x,4),E("iQ",p,4),E("iT",d,3),_.instanceCount=f.length/3,_.boundingSphere=new Un(new X,1e5),_}var w={paper:xe(15722194),ink:xe(1058346),sky:xe(1521981),sky2:xe(2050636),snow:xe(14474443),wall:xe(12832190),wallR:xe(11123116),wall2:xe(14341826),roof:xe(4154467),roofD:xe(2903632),tin:xe(13883595),tinIn:xe(2377546),wood:xe(9210744),woodD:xe(6186588),door:xe(3496026),trim:xe(15722194),stone:xe(10988704),lamp:xe(16249053),far:xe(2313808),far2:xe(1918023),HOT:xe(15859482),kraft:xe(12037266),dark:xe(1783354),mid:xe(8166034)};jt.enabled=!1;var Kr=i=>new X(...i),cl=class{constructor(t){let e=this.r=new rl({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1});e.outputColorSpace=gs,e.autoClear=!1,e.info.autoReset=!1,this.decal=ef();let n=1024;this.shadowRT=new Sn(n,n,{depthTexture:new si(n,n,Hn),minFilter:Re,magFilter:Re}),this.shadowCam=new Ks(-15,15,15,-9,1,60),this.moon=new X(-.52,.62,.6).normalize(),this.u={uRise:{value:1},uFrame:{value:0},uTime:{value:0},uRes:{value:new Xt(1,1)},uPx:{value:1},uNoise:{value:tf()},uDecal:{value:this.decal.tex},uShadow:{value:this.shadowRT.depthTexture},uShadowM:{value:new ce},uShadowOn:{value:1},uInk:{value:Kr(w.ink)},uPaper:{value:Kr(w.paper)},uChalk:{value:new X(.55,.68,.64)},uPaint:{value:1},uNight:{value:1},uHatch:{value:1},uFlash:{value:0},uMoon:{value:this.moon},uLamp:{value:[0,1,2,3].map(()=>new Zt)},uDraw:{value:1},uDrawn:{value:1},uBoil:{value:1},uMis:{value:1},uWide:{value:1},uBias:{value:.07},uLineA:{value:1},uHullPx:{value:2.5},uHullShow:{value:1},uHullBack:{value:.03},uSky:{value:Kr(w.sky)},uSky2:{value:Kr(w.sky2)},uSnow:{value:Kr(w.snow)},uFold:{value:1},uCrease:{value:7},uFlood:{value:1},uSwirl:{value:1},uEdge:{value:new Zt(-68,68,6,98)}}}mat(t,e,n={},s={}){return new bn({vertexShader:t,fragmentShader:e,uniforms:{...this.u,...s},...n})}fill(t,e){return this.mat(Xd,Yd,{polygonOffset:!0,polygonOffsetFactor:1.2,polygonOffsetUnits:2,...t},e)}hull(t,e){return this.mat(Zd,$d,{side:rn,...t},e)}line(t,e){return this.mat(Kd,Jd,{transparent:!0,depthWrite:!1,side:ge,...t},e)}page(){return this.mat(jd,Qd,{side:ge,polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:6})}figMats(t,e){let n={uObj:{value:new Xt(t,e)}},s={defines:{DYN:1}};return()=>({solid:[this.fill(s,n),this.hull(s,n)],line:this.line(s,n),u:n})}size(t,e,n){this.r.setPixelRatio(n),this.r.setSize(t,e,!1);let s=Math.round(t*n),r=Math.round(e*n);this.u.uRes.value.set(s,r),this.u.uPx.value=Math.max(.75,Math.min(s/620,r/860)*(t<e?1.18:1)),this.w=t,this.h=e,this.dpr=n}shadow(t,e,n=15){let s=this.shadowCam;s.left=-n,s.right=n,s.top=n,s.bottom=-n*.7,s.updateProjectionMatrix(),s.position.copy(e).addScaledVector(this.moon,32),s.lookAt(e),s.updateMatrixWorld(),this.u.uShadowM.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);let r=this.r,o=this.u.uShadowOn.value,a=this.u.uShadow.value;this.u.uShadowOn.value=0,this.u.uShadow.value=null,s.layers.set(1),r.setRenderTarget(this.shadowRT),r.clear(!0,!0,!1),r.render(t,s),r.setRenderTarget(null),this.u.uShadowOn.value=o,this.u.uShadow.value=a}};function rr(i){let t=new ue(11);t.delayAt=l=>t.zb!==0?t.delay:.04+l[1]*.007;let e=[1,0,0],n=[0,1,0],s=[0,0,-1],r=(l,c,m,h,f,g)=>t.panel([l,c,g?.z??0],e,n,m,h,f,g),o=(l,c,m,h,f,g)=>t.panel([2.62+(g?.dx??0),c,l],s,n,m,h,f,g);t.with({rank:0,delay:.05,jit:.09},()=>{t.box(0,0,-2.4,5.1,3.3,4.8,w.wall,{cols:{r:w.wallR,l:w.wallR},lw:3.8,top:1.02,lean:.05,grime:.42})}),t.with({rank:0,delay:.2,jit:.08},()=>{t.box(.08,3.3,-2.35,5.7,2.75,5.15,w.wall2,{cols:{r:w.wall,l:w.wall},lw:3.8,top:.97,lean:-.12})}),t.with({rank:0,delay:.34,jit:.06},()=>{t.prism([[-2.75,6],[2.75,6.03],[-.05,8.25]],-4.85,.16,w.wall2,{lw:3.2,back:w.wall});let l=.22,c=(m,h,f,g,x)=>{let p=[m[0],m[1],g],d=[h[0],h[1],g],_=[m[0],m[1]+l*1.3,g],b=[h[0],h[1]+l*1.3,g],y=A=>[A[0]+t.j(0,.05),A[1],f],E=y(p),S=y(d),v=y(_),M=y(b),L=h[0]>m[0],R=(A,I)=>L?t.quad(...A,x,I):t.quad(A[1],A[0],A[3],A[2],x,I);return R([p,d,b,_]),R([_,b,M,v]),R([S,E,v,M]),L?t.quad(d,S,M,b,x):t.quad(S,d,b,M,x),R([E,S,d,p],{dark:.7}),t.loop([p,d,b,_],3.4),t.line([_,v,M,b],3),t.line([d,S,M],2.6),[_,b,v,M]};t.slabL=c([-.05,8.12],[-3.45,5.55],-5.1,.72,w.roof),t.slabR=c([-.05,8.12],[3.4,5.6],-5.1,.72,w.roof)}),t.with({rank:2,delay:.36},()=>{for(let l of[t.slabL,t.slabR])for(let c=1;c<6;c++){let m=Si(l[0],l[1],c/6),h=Si(l[2],l[3],c/6);m[1]+=.02,h[1]+=.02;let f=t.R()*.2,g=.55+t.R()*.45;t.line([Si(m,h,f),Si(m,h,g)],1.5);for(let x=0;x<6;x++){let p=f+(g-f)*(x+t.R()*.6)/6,d=Si(m,h,p),_=Si(Si(l[0],l[1],Math.min(1,(c+.8)/6)),Si(l[2],l[3],Math.min(1,(c+.8)/6)),p+.01);t.R()>.35&&t.line([d,_],1.3)}}}),t.with({rank:3,delay:.2},()=>{t.quad([-2.75,5.4,.24],[2.7,5.4,.24],[2.7,6,.24],[-2.7,6,.24],w.wall2,{dark:[0,0,.8,.8]}),t.quad([-2.55,2.75,.03],[2.6,2.75,.03],[2.62,3.32,.03],[-2.5,3.32,.03],w.wall,{dark:[0,0,.85,.85]})}),t.with({delay:.6,zb:0,rank:0,jit:.04},()=>{let m=h=>[h[0]+h[1]*.05,h[1]+h[0]*-.045,h[2]];t.lathe(-.05,8,-2.3,[[.62,0],[.66,.5],[.62,1],[2.95,3.25],[3.05,3.6]],22,w.tin,{m,rings:[[4,4.4],[3,2.4],[2,2.2]]}),t.lathe(-.05,8,-2.3,[[.3,.9],[2.8,3.22],[2.96,3.6]],22,w.tinIn,{m,flip:!0,hull:!1,dark:.3}),t.lathe(-.05,8,-2.3,[[2.93,3.6],[3.06,3.6]],22,w.trim,{m,hull:!1}),t.lathe(-.05,8,-2.3,[[.31,.9],[.02,.88]],14,w.ink,{m,hull:!1,flip:!0}),t.rank=2;for(let h=0;h<9;h++){let f=h/9*6.283+.2,g=(x,p)=>{let d=m([x*Math.cos(f),p,x*Math.sin(f)]);return[d[0]+-.05,d[1]+8,d[2]+-2.3]};t.line([g(.75,1.08),g(2.92,3.2)],1.8);for(let x of[.25,.5,.78]){let p=g(.66+2.3*x+.04,1+2.25*x),d=[p[0]+.05,p[1]+.07,p[2]];t.line([p,d],3)}}for(let h=0;h<12;h++){let f=h/12*6.283,g=(x,p)=>{let d=m([x*Math.cos(f),p,x*Math.sin(f)]);return[d[0]+-.05,d[1]+8,d[2]+-2.3]};t.line([g(.34,.98),g(1.5,2.1),g(2.72,3.2)],1.8)}for(let[h,f]of[[2.1,2.62],[1.2,1.84]]){let g=[];for(let x=0;x<=26;x++){let p=x/25*6.4,d=m([h*Math.cos(p),f,h*Math.sin(p)]);g.push([d[0]+-.05,d[1]+8,d[2]+-2.3])}t.line(g,1.8)}t.rank=1;for(let[h,f]of[[-1,.9],[1,.9],[1,-1],[-1,-1]])t.tube([[-.05+h*1.75,6.95,-2.3+f*1.7],[-.05+h*1.62,10.15,-2.3+f*1.05]],.075,w.wood)}),t.with({delay:.5,rank:1,zb:0},()=>{t.box(2.15,6.4,-3.7,.72,2.2,.72,w.kraft,{lw:2.8}),t.box(2.15,8.6,-3.7,.95,.22,.95,w.stone,{lw:2.6})}),t.with({rank:1,delay:.1},()=>{let l=i.machine;r(-1.02,1.62,2.5,1.72,w.trim,{off:.03,lw:3}),r(-1.02,1.62,2.22,1.46,w.lamp,{off:.06,lw:2,win:1,uv:[l[0],l[1]+.02,l[2],l[3]]}),t.line([[-1.02,.9,.09],[-1,2.36,.09]],2.6),t.line([[-2.12,1.72,.09],[.1,1.7,.09]],2.6),t.box(-1.02,.52,.14,2.75,.2,.34,w.wood,{lw:2.4}),r(1.5,1.32,1.36,2.5,w.trim,{off:.03,lw:3}),r(1.5,1.28,1.1,2.3,w.lamp,{off:.06,lw:2,win:1}),t.poly([[.98,.13,.08],[.55,.1,.95],[.55,2.42,.95],[.98,2.42,.08]].reverse(),w.door,{lw:2.8}),t.poly([[.97,.13,.08],[.54,.1,.95],[.54,2.42,.95],[.97,2.42,.08]],w.door,{}),t.loop([[.9,.4,.27],[.66,.4,.76],[.66,1.15,.76],[.9,1.15,.27]],1.6),t.loop([[.9,1.4,.27],[.66,1.4,.76],[.66,2.2,.76],[.9,2.2,.27]],1.6),t.box(1.5,0,.45,1.9,.16,.95,w.stone,{lw:2.6})}),t.with({rank:1,delay:.3,jit:.05},()=>{let l=i.sign;t.box(-.2,2.78,.28,3.9,1.18,.3,w.paper,{lw:3.8,uvF:l,cols:{r:w.stone,t:w.trim},lean:.06}),t.line([[-1.9,3.95,.3],[-1.75,4.45,.05]],2),t.line([[1.5,3.95,.3],[1.4,4.45,.05]],2)}),t.with({rank:1,delay:.4},()=>{for(let[l,c,m]of[[-1.35,1.25,i.shadeA],[1.3,1.1,null]])r(l,5,c+.24,1.34,w.trim,{z:.24,off:.02,lw:2.8}),r(l,5,c,1.12,m?w.lamp:w.dark,{z:.24,off:.05,lw:1.8,win:m?1:0,uv:m||void 0}),t.line([[l,4.45,.32],[l,5.55,.32]],2.2),t.box(l,4.2,.36,c+.5,.14,.3,w.wood,{lw:2.2});t.line([[.8,4.6,.32],[1.2,5.3,.32]],1.4,{chalk:1}),t.line([[1,4.55,.32],[1.35,5.15,.32]],1.4,{chalk:1})}),t.with({rank:1,delay:.5},()=>{let h=[],f=i.clock;for(let x=0;x<18;x++){let p=x/18*6.2832;h.push([-.05+Math.cos(p)*.62,6.95+Math.sin(p)*.6,.22])}t.poly(h,w.lamp,{win:.8,uv:h.map(x=>[(f[0]+f[2])/2+(x[0]- -.05)/.64*(f[2]-f[0])/2,(f[1]+f[3])/2+(x[1]-6.95)/.64*(f[3]-f[1])/2])});let g=[];for(let x=0;x<=22;x++){let p=x/20*6.2832+1;g.push([-.05+Math.cos(p)*.64,6.95+Math.sin(p)*.62,.22+.02])}t.line(g,3.2),t.line([[-.05,6.95,.22+.03],[-.05+.07,6.95+.3,.22+.03]],4.6),t.line([[-.05,6.95,.22+.03],[-.05+.17,6.95+.46,.22+.03]],3)}),t.with({rank:1,delay:.3},()=>{o(-3.3,1.9,1.3,1.2,w.trim,{lw:2.6}),o(-3.3,1.9,1.05,.95,w.lamp,{off:.05,lw:1.8,win:1}),t.line([[2.7,1.42,-3.3],[2.7,2.38,-3.3]],2),o(-1.4,4.9,1,1,w.trim,{dx:.3,lw:2.4}),o(-1.4,4.9,.78,.78,w.dark,{dx:.3,off:.05,lw:1.6}),t.delay=.55,t.tube([[.35,8.9,-1.7],[1.5,9,-1],[2.6,8.3,-.75],[3.15,7.2,-.72],[3.18,4.2,-.72],[3.16,2.2,-.72],[2.95,1.65,-.72],[2.5,1.5,-.72]],.2,w.tin,{seg:8});for(let l of[6.6,4.6,2.6])t.lathe(3.17,l,-.72,[[.27,-.1],[.29,0],[.27,.1]],9,w.stone)}),t.with({rank:3,delay:.15},()=>{let l=(c,m,h,f)=>{for(let g=0;g<3;g++){let x=1+(t.R()*2.4|0);for(let p=0;p<x;p++){let d=c+p*.5+g%2*.22,_=m+g*.2;f?t.loop([[2.66,_,h-d],[2.66,_,h-d-.4],[2.66,_+.15,h-d-.4],[2.66,_+.15,h-d]],1.2):t.loop([[d,_,h],[d+.4,_,h],[d+.4,_+.15,h],[d,_+.15,h]],1.2)}}};l(-2.4,.18,.06),l(-.15,4.55,.28),l(-2.6,5.35,.28),l(2.05,2.2,.06),l(1.6,.4,0,1),l(3.6,2.5,0,1),l(.3,2.4,0,1),l(2.2,4,.02)});let a=(l,c,m,h,f,g,x=0)=>{for(let p=0;p<g;p++)t.box(l+t.j(0,.05),c+p*.26,m+t.j(0,.05),h,.25,f,w.trim,{lw:2,rot:x+t.j(0,.12),uvT:i.news,jit:.025});t.line([[l-h*.1,c+g*.26+.02,m+f*.5],[l-h*.08,c+g*.26+.02,m-f*.5]],2.6)};t.with({rank:2,delay:.3,zb:.9},()=>{a(-1.55,0,.95,.95,.7,4),a(-.62,0,1.05,.9,.66,2,.25)}),t.with({rank:2,delay:.45,zb:-2},()=>{a(3.5,0,-2.4,.9,.9,5,.1)}),t.with({rank:1,delay:.4,zb:1.6},()=>{t.lathe(-5.6,0,1.6,[[.34,0],[.32,.22],[.13,.42],[.09,1.4],[.08,5]],9,w.dark),t.tube([[-5.6,4.95,1.6],[-5.6+.15,5.5,1.6],[-5.6+.7,5.72,1.6],[-5.6+1.15,5.5,1.6]],.07,w.dark),t.lathe(-5.6+1.2,5.02,1.6,[[.62,0],[.5,.16],[.12,.44],[.05,.6]],12,w.roof,{rings:[[0,2.6]]}),t.ball(-5.6+1.2,4.98,1.6,.2,w.lamp,{win:1,seg:9})}),t.with({rank:1,delay:.45,zb:-1},()=>{t.tube([[7.6,0,-1.2],[7.6+.12,4.5,-1.2],[7.6-.1,9.6,-1.2]],[.2,.13],w.woodD),t.box(7.6-.08,8.5,-1.2,2.5,.17,.17,w.woodD,{lw:2.2}),t.box(7.6-.06,7.8,-1.2,1.8,.15,.15,w.woodD,{lw:2});for(let h of[-1.1,-.4,.5,1.1])t.lathe(7.6+h-.08,8.66,-1.2,[[.07,0],[.1,.12],[.05,.25]],7,w.trim);let m=(h,f,g)=>{let x=[];for(let p=0;p<=12;p++){let d=p/12,_=Si(h,f,d);_[1]-=Math.sin(d*Math.PI)*g,x.push(_)}t.line(x,1.7,{chalk:.55})};m([7.6-1.18,8.9,-1.2],[3.3,6.5,-.4],.8),m([7.6-.48,8.9,-1.2],[3.3,6.2,-.9],1.1),m([7.6+.42,8.9,-1.2],[21,9.4,-2],1.7),m([7.6+1.02,8.9,-1.2],[21,9,-2],2.1)}),t.with({rank:2,delay:.3,zb:2.6},()=>{let m=(h,f,g)=>{let x=p=>{let d=[];for(let _=0;_<=18;_++){let b=_/17*6.283;d.push([h+Math.cos(b)*p,g+Math.sin(b)*p,f])}return d};t.line(x(g),4.2),t.line(x(g*.8),1.5);for(let p=0;p<6;p++){let d=p/6*3.14159;t.line([[h+Math.cos(d)*g*.8,g+Math.sin(d)*g*.8,f],[h-Math.cos(d)*g*.8,g-Math.sin(d)*g*.8,f]],1)}};m(5.4-1.35,2.4,.5),m(5.4+.95,2.4+.62,.5),m(5.4+.95,2.4-.62,.5),t.box(5.4+1,.72,2.4,1.7,.8,1.15,w.mid,{lw:2.8,uvF:[i.small[0]-.02,i.small[1],i.small[2]+.02,i.small[3]],top:1.06}),t.tube([[5.4-1.35,.5,2.4],[5.4-1.12,1.35,2.4],[5.4-1.02,1.62,2.4]],.05,w.dark),t.tube([[5.4-1.2,1.1,2.4],[5.4-.55,.55,2.4],[5.4+.4,.72,2.4]],.05,w.dark),t.tube([[5.4-.5,.55,2.4],[5.4-.38,1.2,2.4]],.05,w.dark),t.tube([[5.4-1.2,1.62,2.4-.32],[5.4-.98,1.62,2.4],[5.4-1.2,1.62,2.4+.32]],.045,w.dark),t.ball(5.4-.36,1.25,2.4,.2,w.dark,{sy:.45,seg:8});for(let h=0;h<3;h++)t.box(5.4+.65+h*.34,1.5,2.4+t.j(0,.1),.28,.28+t.R()*.2,.8,w.trim,{lw:1.8,jit:.03})}),t.with({rank:2,delay:0,zb:0},()=>{let l=(c,m,h,f,g)=>{let x=[];for(let p=0;p<=10;p++){let d=p/10;x.push([c+(h-c)*d,.03,m+(f-m)*d+(t.R()-.5)*.1])}t.line(x,g)};t.rank=0,l(-15,.5,-2.7,.22,2.6),t.rank=2,l(2.9,.3,15,.5,2.6),l(-15,4.6,15,4.35,2.8),l(-15,4.95,15,4.75,1.4);for(let c=0;c<9;c++){let m=1.6+c*.52,h=1.5+c*.34+c%2*.3,f=[];for(let g=0;g<=8;g++){let x=g/8*6.6;f.push([m+Math.cos(x)*.13,.03,h+Math.sin(x)*.08])}t.line(f,1.5)}});let u=(l,c,m,h,f,g,x)=>t.with({rank:3,delay:x,zb:c,jit:.12},()=>{let p=[[l-m/2,0],[l+m/2,0],[l+m/2,h],[l+m*.1,h+f],[l-m/2,h*.96]].map(([d,_])=>[t.j(d),_?t.j(_):0,c]);t.poly(p,g,{lw:2.2}),t.chalk=0;for(let d=0;d<3;d++)if(t.R()>.3){let _=l+(t.R()-.5)*m*.6,b=h*(.25+t.R()*.5);t.loop([[_,b,c+.03],[_+.5,b,c+.03],[_+.5,b+.6,c+.03],[_,b+.6,c+.03]],1.3)}});return u(-9.6,-4.2,5.2,4.2,1.5,w.far,.75),u(-14.8,-5.2,5.5,5.8,1.2,w.far2,.9),u(-5.3,-5.6,3.6,3.1,1.6,w.far2,.85),u(6.4,-5.2,4.6,3.6,1.8,w.far,.7),u(11.4,-5.8,5.4,5.2,1.1,w.far2,.85),u(16.4,-4.8,4.8,3.9,1.5,w.far,.95),t}var Jr=(i,t=3)=>{let e=new ue(t);return i(e),{all:e.merged(),round:e.geometry("round")}},or=class{constructor(t,e,n){this.r=t,this.S=7,this.N=7;let s=(this.N+1)*this.S,r=this.g=new ze;this.p=new Float32Array(s*3),this.n=new Float32Array(s*3),r.setAttribute("position",new Le(this.p,3)),r.setAttribute("normal",new Le(this.n,3));let o=new Float32Array(s*3),a=new Float32Array(s*4),u=new Float32Array(s*2).fill(-1);for(let c=0;c<s;c++)o.set(e,c*3);r.setAttribute("color",new Le(o,3)),r.setAttribute("aK",new Le(a,4)),r.setAttribute("aUv",new Le(u,2));let l=[];for(let c=0;c<this.N;c++)for(let m=0;m<this.S;m++){let h=(m+1)%this.S,f=c*this.S;l.push(f+m,f+h,f+this.S+h,f+m,f+this.S+h,f+this.S+m)}r.setIndex(l),this.mesh=new Yt;for(let c of n){let m=new zt(r,c);m.frustumCulled=!1,m.userData.hull=c.userData.hull,this.mesh.add(m)}}set(t,e,n){let{N:s,S:r,p:o,n:a,r:u}=this,l=[0,0,0],c=[0,0,0];for(let m=0;m<=s;m++){let h=m/s,f=1-h;for(let E=0;E<3;E++)l[E]=f*f*t[E]+2*f*h*e[E]+h*h*n[E],c[E]=2*f*(e[E]-t[E])+2*h*(n[E]-e[E]);let g=Math.hypot(...c)||1;c[0]/=g,c[1]/=g,c[2]/=g;let x=c[1],p=-c[0],d=0;g=Math.hypot(x,p),g<.05&&(x=1,p=0,g=1),x/=g,p/=g;let _=p*c[2]-d*c[1],b=d*c[0]-x*c[2],y=x*c[1]-p*c[0];for(let E=0;E<r;E++){let S=E/r*6.2832,v=Math.cos(S),M=Math.sin(S),L=x*v+_*M,R=p*v+b*M,A=d*v+y*M,I=(m*r+E)*3;a[I]=L,a[I+1]=R,a[I+2]=A,o[I]=l[0]+L*u,o[I+1]=l[1]+R*u,o[I+2]=l[2]+A*u}}this.g.attributes.position.needsUpdate=this.g.attributes.normal.needsUpdate=!0}};function Qi(i,t,e={}){let{solid:n,line:s}=i(),r=new Yt,o=new Yt,a=new Yt;r.add(o),o.add(a);let u=(A,I,T)=>{let D=new Yt;for(let O of T||n){let H=new zt(O===n[1]?A.round:A.all,O);H.frustumCulled=!1,D.add(H)}return I.add(D),D},l=e.coat||w.mid,c=e.trousers||w.dark,m=w.paper;u(Jr(A=>{A.lathe(0,0,0,[[.02,.4],[.25,.41],[.37,.52],[.385,.7],[.33,.92],[.23,1.08],[.05,1.13]],14,l,{sz:.86,colAt:e.apron?(I,T)=>I<4&&T>=1&&T<=5?e.apron:I<2?c:l:I=>I<2?c:l}),e.scarf&&A.lathe(0,1.02,0,[[.2,0],[.29,.05],[.27,.13],[.16,.16]],12,e.scarf,{sz:.95})}),o),a.position.set(0,1.08,0),u(Jr(A=>{A.ball(0,.3,0,.39,m,{sy:.9,seg:16,n:9,win:.35});for(let I of[-1,1])A.ball(I*.14,.235,.352,e.glasses?.046:.058,w.ink,{sy:1.4,seg:7,n:5,hull:!1,win:1});if(e.glasses)for(let I of[-1,1]){let T=[],D=[];for(let O=0;O<=14;O++){let H=O/14*6.2832;T.push([I*.155+Math.cos(H)*.145,.235+Math.sin(H)*.14,.4])}A.tube(T,.02,w.ink,{seg:5,hull:!1})}e.glasses&&A.tube([[-.03,.25,.41],[.03,.25,.41]],.013,w.ink,{seg:5,hull:!1})}),a),u(Jr(A=>{let I=t.news,T=(q,et)=>[I[0]+(I[2]-I[0])*q,I[1]+(I[3]-I[1])*et],D=[-.5,.5,0],O=[.5,.52,0],H=[.03,1.02,0],F=[.02,.47,.38],z=[0,.49,-.38],U=(q,et,ft,W)=>{A.poly([q,et,ft],w.trim,{uv:W})};U(D,F,H,[T(0,.55),T(.5,.5),T(.5,1)]),U(F,O,H,[T(.5,.5),T(1,.55),T(.5,1)]),U(O,z,H,[T(0,.1),T(.5,.05),T(.5,.5)]),U(z,D,H,[T(.5,0),T(1,0),T(.5,.5)]),A.poly([z,O,F,D],w.kraft,{dark:.4});let k=(q,et,ft)=>[q[0]*et,q[1]+ft,q[2]*et];A.poly([k(D,1.08,-.05),k(F,1.1,-.05),k(F,1,.19),k(D,.9,.18)],w.trim,{uv:[T(0,.2),T(.5,.2),T(.5,.42),T(0,.42)]}),A.poly([k(F,1.1,-.05),k(O,1.08,-.05),k(O,.9,.18),k(F,1,.19)],w.trim,{uv:[T(.5,.2),T(1,.2),T(1,.42),T(.5,.42)]}),A.poly([k(O,1.08,-.05),k(z,1.1,-.05),k(z,1,.19),k(O,.9,.18)],w.trim),A.poly([k(z,1.1,-.05),k(D,1.08,-.05),k(D,.9,.18),k(z,1,.19)],w.trim)},5),a,[n[0]]);let h=[[f([-.5,.5,0],1.08,-.05),f([.02,.47,.38],1.1,-.05),f([.5,.52,0],1.08,-.05)],[f([-.5,.5,0],.9,.18),f([.02,.47,.38],1,.19),f([.5,.52,0],.9,.18),[.03,1.02,0],f([-.5,.5,0],.9,.18)],[f([-.5,.5,0],1.08,-.05),f([-.5,.5,0],.9,.18)],[f([.5,.52,0],1.08,-.05),f([.5,.52,0],.9,.18)],[f([.02,.47,.38],1,.19),[.03,1.02,0]],[f([.02,.47,.38],1.1,-.05),f([.02,.47,.38],1,.19)]];function f(A,I,T){return[A[0]*I,A[1]+T,A[2]*I]}let g=new zt(an(h.map(A=>({pts:A,w:2.8,delay:0,zb:0,chalk:0,rank:0})),{order:!1}),s);g.frustumCulled=!1,g.renderOrder=5,a.add(g);let x=Jr(A=>A.ball(0,0,0,.125,m,{seg:10,n:6})),p=Jr(A=>A.lathe(0,0,.05,[[.02,0],[.17,.01],[.19,.08],[.13,.18],[.02,.21]],12,e.shoes||w.ink,{sz:1.35})),d=u(x,o),_=u(x,o),b=u(p,r),y=u(p,r),E=new or(.068,l,n),S=new or(.068,l,n),v=new or(.078,c,n),M=new or(.078,c,n);o.add(E.mesh,S.mesh),r.add(v.mesh,M.mesh);let L=new X,R={root:r,body:o,head:a,hL:d,hR:_,mats:n,lineMat:s,pose(A){o.position.set(A.sway||0,A.hop||0,0),o.rotation.set(A.lean||0,A.twist||0,A.tilt||0),o.scale.set(1+(A.sq||0)*.5,1-(A.sq||0),1+(A.sq||0)*.5),a.rotation.set(A.nod||0,A.turn||0,A.cock||0);let I=(z,U)=>[(z*.33+U[0])/2+z*(A.elbow??.16),(.9+U[1])/2-.12,U[2]/2+(A.ez??.02)],T=A.L||[-.52,.52,.1],D=A.R||[.52,.52,.1];d.position.set(...T),_.position.set(...D),E.set([-.27,.93,0],I(-1,T),T),S.set([.27,.93,0],I(1,D),D);let O=A.fl||[-.19,0,.02],H=A.fr||[.19,0,.02];b.position.set(...O),y.position.set(...H),b.rotation.set(A.flr||0,-.25,0),y.rotation.set(A.frr||0,.25,0);let F=.52+(A.hop||0);v.set([-.17+(A.sway||0),F,0],[(O[0]-.17)/2-.05,(O[1]+.1+F)/2,O[2]/2+.08],[O[0],O[1]+.1,O[2]]),M.set([.17+(A.sway||0),F,0],[(H[0]+.17)/2+.05,(H[1]+.1+F)/2,H[2]/2+.08],[H[0],H[1]+.1,H[2]])}};return R.pose({}),R}var nf=["\u767E\u5EA6","B \u7AD9","\u5FAE\u535A","\u77E5\u4E4E","\u6296\u97F3","\u8D34\u5427"],sf=["\u9694\u58C1\u7684\u4ED9\u4EBA\u638C\u5F00\u82B1\u4E86","\u697C\u4E0B\u7684\u732B\u53C8\u5347\u804C\u4E86","\u539F\u6765\u5927\u5BB6\u90FD\u4E0D\u4F1A\u53E0\u88AB\u5B50","\u6709\u4EBA\u628A\u95F9\u949F\u8C03\u65E9\u4E86\u4E94\u5206\u949F","\u4ED6\u7EC8\u4E8E\u56DE\u4E86\u4E00\u4E2A\u201C\u55EF\u201D","\u4E00\u89C9\u9192\u6765\u5168\u53D8\u4E86","\u771F\u7684\u6709\u4EBA\u8FD9\u6837\u5403\u897F\u74DC","\u6700\u540E\u4E00\u4E2A\u77E5\u9053\u7684\u662F\u6211","\u8FD9\u628A\u4F1E\u5230\u5E95\u662F\u8C01\u7684","\u7535\u68AF\u91CC\u90A3\u53E5\u8BDD\u706B\u4E86","\u4E13\u5BB6\u8BF4\u4E86\u7B49\u4E8E\u6CA1\u8BF4","\u7B2C\u4E8C\u676F\u5976\u8336\u53BB\u54EA\u4E86","\u5979\u53EA\u8BF4\u4E86\u4E09\u4E2A\u5B57","\u8FDE\u591C\u5220\u4E86\u53C8\u53D1","\u51CC\u6668\u4E24\u70B9\u8C01\u8FD8\u6CA1\u7761","\u4E91\u4E5F\u4F1A\u8FF7\u8DEF","\u5927\u5BB6\u7A81\u7136\u90FD\u5728\u627E\u52FA\u5B50","\u770B\u5B8C\u6C89\u9ED8\u4E86","\u540E\u7EED\u6765\u4E86\u4F46\u6CA1\u5168\u6765","\u5341\u4E2A\u4EBA\u91CC\u4E5D\u4E2A\u70B9\u5934","\u6708\u4EAE\u4ECA\u5929\u8BF7\u5047\u4E86","\u4E00\u53EA\u9E3D\u5B50\u6253\u4E71\u4E86\u8BA1\u5212","\u5168\u7F51\u90FD\u5728\u7B49\u4E0B\u4E00\u53E5","\u5230\u5E95\u5148\u8FC8\u54EA\u53EA\u811A","\u8FD9\u8C01\u9876\u5F97\u4F4F","\u62D6\u978B\u53EA\u5269\u5DE6\u811A","\u53CD\u8F6C\u4E86\u53C8\u53CD\u8F6C","\u96EA\u4EBA\u88AB\u8981\u6C42\u51FA\u793A\u8BC1\u4EF6"];var ot=typeof document<"u"&&(new URLSearchParams(location.search).get("production")==="1"||document.body?.dataset.production==="true"),Xe=(i,t=120)=>typeof i=="string"?[...i.replace(/[\u0000-\u001f\u007f]/g," ").replace(/\s+/g," ").trim()].slice(0,t).join(""):"",ul=i=>Array.isArray(i)?i:[],fu=(i,t)=>ul(i).slice(0,28).map(t),rf=i=>Number.isInteger(i)&&i>=0?i:ul(i).length,Dt={title:"",sources:[],facts:[],drafts:[],sourceCount:0,factCount:0,confirmed:0,synthetic:!1,article:null,editor:null,opinion:null,angle:null,review:null,version:0},of="",Nx=i=>Xe(i?.body||ul(i?.blocks).map(t=>t?.text).filter(Boolean).join(`
`),500),af=i=>({title:Xe(i?.title),platform:Xe(i?.platform,24),body:Nx(i)});function lf(i={}){let t=fu(i.sourceTitles??i.sources,x=>({title:Xe(x?.title??x),platform:Xe(x?.platform,14),kind:Xe(x?.kind,16)})).filter(x=>x.title),e=fu(i.factLines??i.facts,x=>({claim:Xe(x?.claim??x),status:Xe(x?.status,24)})).filter(x=>x.claim),n=fu(i.draftList??i.drafts,af).filter(x=>x.title),s=i.article&&typeof i.article=="object"?af(i.article):null,r=i.editor,o=i.opinion,a=i.angle,u=i.review,l=r&&typeof r=="object"?{recommendation:Xe(r.recommendation,20),readerQuestion:Xe(r.readerQuestion,160),summary:Xe(r.summary,160)}:null,c=o&&typeof o=="object"?{status:Xe(o.status,20),summary:Xe(o.summary,160),focus:ul(o.focus).slice(0,2).map(x=>Xe(x,100)).filter(Boolean)}:null,m=a&&typeof a=="object"?{selected:a.selected===!0,title:a.selected===!0?Xe(a.title,160):"",summary:Xe(a.summary,160)}:null,h=u&&typeof u=="object"?{verdict:Xe(u.verdict,24),issueCount:Number.isInteger(u.issueCount)&&u.issueCount>=0?u.issueCount:null,summary:Xe(u.summary,160)}:null,f={title:Xe(i.title),sources:t,facts:e,drafts:n,editor:l,opinion:c,angle:m,review:h,sourceCount:rf(i.sourceCount??i.sources??t),factCount:rf(i.factCount??i.facts??e),confirmed:Number.isInteger(i.confirmed)&&i.confirmed>=0?i.confirmed:e.filter(x=>x.status==="confirmed").length,synthetic:i.synthetic===!0,article:s},g=JSON.stringify(f);return g===of?!1:(of=g,Object.assign(Dt,f),Dt.version++,!0)}var ts=(i,t,e=3)=>{let n=[...Xe(i,120)],s=[];for(let r=0;r<n.length&&s.length<e;r+=t)s.push(n.slice(r,r+t).join(""));return n.length>t*e&&s.length&&(s[s.length-1]=[...s.at(-1)].slice(0,-1).join("")+"\u2026"),s},Ne=(i="Bao")=>i+', "Noto Sans CJK SC", "PingFang SC", "Microsoft YaHei", sans-serif';var cf=2;function uf(i){let n=Ie(5);i.width=1024,i.height=1288;let s=i.getContext("2d");return s.fillStyle="#000",s.fillRect(0,0,1024,1288),s.fillStyle="#fff",s.textBaseline="middle",(ot?Array.from({length:28},(o,a)=>a===0?{title:Dt.title||"\u5F85\u9009\u9898",platform:Dt.synthetic?"\u6F14\u793A":"\u7A3F\u7B7E"}:Dt.sources[a-1]||{title:"",platform:""}):sf.map((o,a)=>({title:o,platform:nf[a%6]}))).forEach(({title:o,platform:a},u)=>{let l=u%cf*512,c=(u/cf|0)*92;s.save(),s.beginPath(),s.rect(l,c,512,92),s.clip(),s.translate(l+256,c+46),s.rotate((n()-.5)*.025);let m=a||(ot&&o?"\u6765\u6E90":"");s.font="30px "+(ot?Ne():"Bao");let h=s.measureText(m).width+18;s.fillRect(-238,-25,h,50),s.fillStyle="#000",s.textAlign="center",s.fillText(m,-238+h/2,2),s.fillStyle="#fff",s.font="50px "+(ot?Ne("Shou"):"Shou"),s.textAlign="left",o?s.fillText(o,-238+h+14,3,460-h):(s.fillRect(-202,-9,140,2),s.fillRect(-202,7,220,2)),s.restore()}),i}function Fx(){let i=uf(document.createElement("canvas")),t=new Qe(i);return t.colorSpace=De,t.generateMipmaps=!0,t.minFilter=Ue,t.anisotropy=4,t}var hl,pu=()=>hl||=Fx();function hf(){ot&&hl&&(uf(hl.image),hl.needsUpdate=!0)}var es=`
${wn}
${Vn}
uniform float uTime, uRain, uSuck, uTick; uniform mat4 uCamW;
#ifndef FREE
attribute vec4 iS; attribute vec2 iH;   // \u968F\u673A\u6570\uFF1Bx: \u7B2C\u51E0\u6761\u5B57  y: 0 \u98CE\u66B4 1 \u8D34\u7740\u955C\u5934
#else
uniform float uRow; uniform vec4 uCurl;
#endif
varying vec2 vUv; varying float vRow, vF, vBand, vDead, vDim; varying vec3 vN;
mat3 rot(vec3 a, float t){ float c=cos(t),s=sin(t),o=1.-c; return mat3(o*a.x*a.x+c,o*a.x*a.y+a.z*s,o*a.z*a.x-a.y*s, o*a.x*a.y-a.z*s,o*a.y*a.y+c,o*a.y*a.z+a.x*s, o*a.z*a.x+a.y*s,o*a.y*a.z-a.x*s,o*a.z*a.z+c); }
void main(){
  vec2 q=position.xy; vUv=uv; vDead=0.; vDim=0.;  // q.x \u2208 [-.5,.5]
  #ifdef FREE
  vRow=uRow; float len=1.;
  float th=q.x*uCurl.x+uCurl.y*sin(q.x*6.+uCurl.z);
  vec3 p=vec3(q.x*(1.-abs(uCurl.x)*.04), q.y*.17, (cos(q.x*uCurl.x)-1.)*(-.22)*sign(uCurl.x+.001)*abs(uCurl.x)*.6+uCurl.y*.09*sin(q.x*6.+uCurl.z));
  vec3 n=normalize(vec3(-th*.6,0.,1.));
  vec4 w=modelMatrix*vec4(p,1.); vN=normalize(mat3(modelMatrix)*n); vBand=th;
  #else
  vRow=iH.x; float k1=iS.x,k2=iS.y,k3=iS.z,k4=iS.w;
  float fl=uTick*.9+k1*40.;            // \u6296\u52A8\u62BD\u5E27
  float amp=.05+.05*k3, z=amp*sin(q.x*7.+fl)+.10*(k2-.5)*4.*q.x*q.x;
  float dz=amp*7.*cos(q.x*7.+fl)+.8*(k2-.5)*q.x;
  vec3 p=vec3(q.x,q.y*.17,z), n=normalize(vec3(-dz,0.,1.)); vBand=dz;
  vec4 w;
  if(iH.y<.5){
    // \u9F99\u5377\uFF1A\u4E0A\u5934\u5BBD\u5F97\u6CA1\u8FB9\uFF0C\u4E0B\u5934\u6536\u8FDB\u6F0F\u6597
    float u=fract(k1+uTime*(.018+.02*k4)); float e=1.-pow(1.-u,1.18);
    float R=1.35+pow(1.-e,1.25)*(8.+30.*k2)*uSpread, h=11.3+pow(1.-e,.92)*(14.+34.*k3)+sin(k4*50.+uTime*.7)*.5;
    float in2=smoothstep(.93,1.,u); R=mix(R,.35,in2); h=mix(h,9.4,in2);
    float an=k4*6.2832+e*5.4+uTime*.05;
    vec3 c=vec3(.1+R*cos(an),h,-2.3+R*sin(an));
    float s=(1.5+1.5*k3)*mix(uBig,1.,e*e)*smoothstep(0.,.05,u)*(1.-in2*.65)*smoothstep(0.,.12,uRain*1.12-fract(k1*7.7+k3))*mix(1.,smoothstep(uClear.x,uClear.y,distance(c,cameraPosition)),step(.01,uClear.y));
    if(uFace.w>0.){ vec3 fd=uFace.xyz-cameraPosition; float q2=clamp(dot(c-cameraPosition,fd)/dot(fd,fd),0.,1.); s*=smoothstep(uFace.w*.5,uFace.w,distance(c,cameraPosition+fd*q2)); }   // \u522B\u6321\u4F4F\u5C0F\u4EBA\u7684\u8138
    vec3 ax=normalize(vec3(k2-.5,.9,k3-.5));
    mat3 M=rot(ax,-an+1.5708+(k3-.5)*1.6+sin(fl*.31)*.35)*rot(vec3(1.,0.,0.),(k2-.5)*1.5+uTime*(.2+k3*.5)*.6)*rot(vec3(0.,0.,1.),(k4-.5)*1.1);
    w=vec4(c+M*(p*s),1.); vN=M*n;
  } else {
    // \u64E6\u7740\u955C\u5934\u8FC7\u53BB\u7684\u51E0\u6761\uFF0C\u5B57\u80FD\u770B\u6E05
    float asp=uRes.x/uRes.y, d=4.2+k1*7.; float hh=d*uHalf, ww=hh*asp;
    float y=fract(k2+uTime*(.022+.02*k3)+uSuck*(.35+k4*.5));
    float sd=k4<.5?-1.:1.;            // \u4ECE\u4E0A\u5934\u8FDB\uFF0C\u5F80\u4E24\u8FB9\u7529\u51FA\u53BB\uFF0C\u4E0D\u538B\u623F\u5B50\u548C\u5B57
    vec3 c=vec3(sd*(ww*mix(.05+k3*.5,1.0,y*y)+y*y*2.2)+sin(uTime*.4+k1*9.)*.2, mix(hh*1.3,-hh*.28,y), -d);
    mat3 M=rot(vec3(0.,0.,1.),(k3-.5)*1.3+sin(uTime*.5+k2*9.)*.12)*rot(normalize(vec3(.3,1.,0.)),sin(uTime*.45+k1*20.)*.55)*rot(vec3(1.,0.,0.),sin(uTime*.6+k3*20.)*.5);
    float s=(2.0+1.0*k3)*smoothstep(0.,.5,uHeroA*1.5-k1*.5);
    w=uCamW*vec4(c+M*(p*s),1.); vN=mat3(uCamW)*(M*n);
  }
  #endif
  vec4 v=viewMatrix*w; vF=dot(normalize((viewMatrix*vec4(vN,0.)).xyz),normalize(-v.xyz));
  gl_Position=projectionMatrix*v;
}`.replace("uniform mat4 uCamW;","uniform mat4 uCamW; uniform float uHalf, uHeroA, uBig, uSpread; uniform vec2 uClear; uniform vec4 uFace;"),Ux=es.slice(0,es.indexOf("void main(){"))+`
uniform float uHx, uFloor; uniform vec3 uX; attribute vec4 iD;   // \u79BB\u4E3B\u89D2\u591A\u8FDC\u3001\u6B7B\u5728\u54EA\u4E00\u5C42\u3001y\u3001z
void main(){
  vec2 q=position.xy; vUv=uv; vRow=iH.x; float k1=iS.x,k2=iS.y,k3=iS.z,k4=iS.w;
  float X=iD.y<.5?uX.x:iD.y<1.5?uX.y:uX.z, x=uHx+iD.x+sin(uTime*.5+k1*20.)*.35, d=max(x-X+.35,0.);
  float open=smoothstep(-17.,-8.,x), born=smoothstep(-17.6,-15.5,x);
  vec3 c=vec3(x, iD.z*mix(.35,1.,open)+sin(x*.6+k1*9.)*.3, iD.w*mix(.3,1.,open)+cos(x*.5+k2*9.)*.3);
  float land=uFloor+.12+k3*k3*.9, y0=c.y, bounce=min(d*1.2,.5+k4*.8);
  float fall=.62*max(d-.25*k4,0.)*max(d-.25*k4,0.);
  if(d>0.){ c.x=X-.30-bounce*.9-k1*1.4*smoothstep(0.,3.,d); c.z+=(k2-.5)*1.6*smoothstep(0.,3.,d); c.y=max(y0-fall,land); }
  float down=smoothstep(0.,1.1,d), lie=1.-smoothstep(0.,.6,c.y-land), mv=1.-lie*step(.01,d);
  float fl=uTick*.9*mv+k1*40., amp=(.05+.05*k3)*mix(1.,.5,lie*down), z=amp*sin(q.x*7.+fl)+.4*(k2-.5)*q.x*q.x, dz=amp*7.*cos(q.x*7.+fl)+.8*(k2-.5)*q.x;
  vec3 p=vec3(q.x,q.y*.17,z), n=normalize(vec3(-dz,0.,1.)); vBand=dz;
  float s=(1.7+1.3*k3)*born;
  mat3 F=rot(vec3(0.,1.,0.),-.45+(k2-.5)*1.1+sin(uTime*.6+k1*30.)*.25)*rot(vec3(1.,0.,0.),(k4-.5)*1.4)*rot(vec3(0.,0.,1.),(k3-.5)*.6);
  mat3 G=rot(vec3(0.,1.,0.),(k2-.5)*5.+d*mv*.8)*rot(vec3(1.,0.,0.),mix(d*2.5*(k1-.5),-1.45,lie))*rot(vec3(0.,0.,1.),(k3-.5)*(1.+d*mv));
  vec3 a=F*(p*s), b=G*(p*s); vec4 w=vec4(c+mix(a,b,down),1.); vN=mix(F*n,G*n,down); vDead=smoothstep(.2,2.6,d); vDim=.55+.45*smoothstep(1.,-3.,iD.w);
  vec4 v=viewMatrix*w; vF=dot(normalize((viewMatrix*vec4(vN,0.)).xyz),normalize(-v.xyz)); gl_Position=projectionMatrix*v;
}`,ar=`
${wn}
${Vn}
uniform sampler2D uText; uniform vec3 uHot, uInk, uMoon; uniform float uInkIt, uBlank;
varying vec2 vUv; varying float vRow, vF, vBand, vDead, vDim; varying vec3 vN;
void main(){
  vec2 q=vUv; float asp=5.9;
  float nn=texture2D(uNoise, vec2(q.x*.9+vRow*.37,q.y*.13+uFrame*.11)).r-.5;
  vec2 e2=min(q,1.-q)*vec2(asp,1.); float e=min(e2.x+nn*.10,e2.y+nn*.09);
  if(e<.015) discard;
  float fw=fwidth(vUv.y)+1e-5;                // \u7EB8\u6761\u9AD8\u5EA6\u7684\u4E00\u4E2A\u50CF\u7D20
  float wpx=min(uPx*2.1*fw,.13);
  float ed=1.-smoothstep(.015+wpx*.7,.015+wpx*1.3+fw*.6,e);
  vec3 c=uHot;
  // \u80CC\u5149\u7684\u4E00\u6BB5\u753B\u51E0\u9053\u6392\u7EBF
  float sh=(1.-uBlank)*smoothstep(.10,.16,vBand*.28*sign(vF)+nn*.1);
  float s=(q.x*asp+q.y*.8)*5.5; float ln=1.-smoothstep(.10,.2,abs(fract(s+nn*.5)-.5));
  float det=smoothstep(.10,.02,fw);
  c=mix(c,uInk,sh*ln*.75*det); c=mix(c,c*vec3(.86,.90,.6),sh*.7);
  if(vF>0.){ vec2 cell=vec2(mod(vRow,2.),floor(vRow*.5)); vec2 uv=vec2((cell.x+clamp(q.x,.01,.99))/2.,1.-(cell.y+1.-clamp(q.y,.03,.97))/14.);
    #ifdef BIG
    uv=q;
    #endif
    float t=texture2D(uText,uv).r; c=mix(c,uInk,smoothstep(.3,.65,t)*mix(.75,1.,det)*(1.-uBlank)); }
  else c*=vec3(.93,.95,.75);
  c*=mix(vec3(1.),vec3(.70,.79,.62),vDim); c=mix(c, dot(c,vec3(.33))*vec3(.62,.80,.76)*.95, vDead);
  c=mix(c,uInk,ed*(1.-smoothstep(.12,.34,fw)));
  gl_FragColor=vec4(c,1.);
}`,dl=class{constructor(t,e,n){let s=Ie(77),r=this.tex=pu();this.E=t,this.u={uText:{value:r},uHot:{value:new X(...w.HOT)},uRain:{value:0},uSuck:{value:0},uTick:{value:0},uHeroA:{value:0},uBig:{value:1.6},uSpread:{value:1},uClear:{value:new Xt},uFace:{value:new Zt},uHalf:{value:.5},uCamW:{value:new ce},uInkIt:{value:0}};let o=new Bn(1,1,12,1),a=new ri;a.index=o.index,a.attributes.position=o.attributes.position,a.attributes.uv=o.attributes.uv;let u=e+n,l=new Float32Array(u*4),c=new Float32Array(u*2);for(let m=0;m<u;m++)if(l.set([s(),s(),s(),s()],m*4),c.set([m%28,m<e?0:1],m*2),m>=e){let h=m-e;l[m*4]=(h+.5)/n,l[m*4+1]=h*.618%1,l[m*4+3]=h*.382%1}a.setAttribute("iS",new On(l,4)),a.setAttribute("iH",new On(c,2)),a.instanceCount=u,a.boundingSphere=new Un(new X,1e5),this.mesh=new zt(a,t.mat(es,ar,{side:ge},this.u)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.base=o}big(t){let e=document.createElement("canvas");e.width=2048,e.height=512;let n=e.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,2048,512),n.fillStyle="#fff",n.font="300px "+(ot?Ne("Shou"):"Shou"),n.textAlign="center",n.textBaseline="middle",n.fillText(ot?Dt.title||"\u5F85\u6838\u5B9E\u7684\u7A3F\u7B7E":t,1024,270,1960);let s=new Qe(e);s.colorSpace=De,s.generateMipmaps=!0,s.minFilter=Ue,s.anisotropy=4;let r={...this.u,uText:{value:s},uRow:{value:0},uCurl:{value:new Zt}},o=new zt(this.base,this.E.mat(es,ar,{side:ge,depthTest:!1,transparent:!0,defines:{FREE:1,BIG:1}},r));return o.frustumCulled=!1,o.curl=r.uCurl.value,o.renderOrder=40,o.productionTexture=s,o}updateBig(t){if(!ot||!t?.productionTexture)return;let e=t.productionTexture,n=e.image,s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,n.width,n.height),s.fillStyle="#fff",s.font="300px "+Ne("Shou"),s.textAlign="center",s.textBaseline="middle",s.fillText(Dt.title||"\u5F85\u6838\u5B9E\u7684\u7A3F\u7B7E",1024,270,1960),e.needsUpdate=!0}free(t){let e={...this.u,uRow:{value:t},uCurl:{value:new Zt(.6,.5,0,0)}},n=new zt(this.base,this.E.mat(es,ar,{side:ge,defines:{FREE:1}},e));return n.frustumCulled=!1,n.curl=e.uCurl.value,n.renderOrder=7,n}};function df(i,t,e,n){let s=Ie(31),r=pu(),o={uText:{value:r},uHot:{value:new X(...w.HOT)},uTick:{value:0},uHx:{value:0},uFloor:{value:n},uX:{value:new X(...e)}},a=new Bn(1,1,12,1),u=new ri;u.index=a.index,u.attributes.position=a.attributes.position,u.attributes.uv=a.attributes.uv;let l=new Float32Array(t*4),c=new Float32Array(t*2),m=new Float32Array(t*4);for(let p=0;p<t;p++){l.set([s(),s(),s(),s()],p*4),c.set([1+p%27,0],p*2);let d=p/t,_=d<.74?0:d<.94?1:2,b,y;do b=(s()*2-1)*3.1,y=-3.6+s()*6.4;while(Math.abs(b)<(y>-.5?1.25:.55));m.set([(s()*2-1)*(_?6:11)+(_?0:1),_,b,y],p*4)}let h=(p,d,_)=>u.setAttribute(p,new On(d,_));h("iS",l,4),h("iH",c,2),h("iD",m,4),u.instanceCount=t,u.boundingSphere=new Un(new X,1e5);let f=new zt(u,i.mat(Ux,ar,{side:ge},o));f.frustumCulled=!1,f.renderOrder=7;let g={...o,uBlank:{value:0},uRow:{value:0},uCurl:{value:new Zt(.6,.5,0,0)}},x=new zt(a,i.mat(es,ar,{side:ge,defines:{FREE:1}},g));return x.frustumCulled=!1,x.curl=g.uCurl.value,x.renderOrder=9,{mesh:f,hero:x,blank:g.uBlank,set({hx:p,tick:d}){o.uHx.value=p,o.uTick.value=d}}}var Ox=es.slice(0,es.indexOf("void main(){"))+`
attribute vec4 iD; uniform float uGo,uDie,uBul,uFloor,uX0;
void main(){
  vec2 q=position.xy; vUv=uv; vDim=0.; vRow=iH.x; float k1=iS.x,k2=iS.y,k3=iS.z,k4=iS.w, s=iD.z, fl=uTick*.9+k1*40.;
  float a=clamp((uGo-(.56+.34*iD.w))/.20+1.,0.,1.), fly=1.-a, hit=smoothstep(.94,1.,a), late=clamp((uGo-(.56+.34*iD.w))/.10,0.,1.);
  float go2=step(.80,k4), thr=go2*clamp((uDie-(.10+.45*k1))/.34,0.,1.); thr*=thr;   // \u4E94\u6761\u91CC\u653E\u8FC7\u53BB\u4E00\u6761\uFF0C\u8DDF\u7740\u4E3B\u89D2\u4E00\u8D77\u94BB
  float d=(1.-go2)*clamp((uDie-(.02+.42*(1.-(iD.x+3.7)/7.4)*.6+.12*k3))/.5,0.,1.), dead=step(.001,d); vDead=smoothstep(0.,.10,d);
  float amp=mix(.22,.028,hit), z=amp*sin(q.x*7.+fl), dz=amp*7.*cos(q.x*7.+fl); vBand=dz*.6; vec3 p=vec3(q.x,q.y*.17,z)*s*(1.+.30*hit*(1.-late)*(1.-dead)); vec3 n=normalize(vec3(-dz,0.,1.));
  vec3 L=rot(vec3(0.,0.,1.),(k2-.5)*1.5)*p, Ln=rot(vec3(0.,0.,1.),(k2-.5)*1.5)*n;
  vec3 ax=normalize(vec3(k2-.5,k3-.3,k4-.5)); mat3 T=rot(ax,fly*(4.+k3*6.)+d*(2.+4.*k4)+thr*(1.2+k3)); L=T*L; Ln=T*Ln;
  vec3 w0=vec3(L.z,L.y,-L.x), wn=vec3(Ln.z,Ln.y,-Ln.x);
  float y=iD.x, zz=iD.y, b=.02+max(0.,cos(y/3.7*1.5708)*cos(zz/4.1*1.5708)); float x=uX0-.62-.10*k1+b*uBul;
  vec3 c=vec3(x-fly*fly*34.-fly*3., mix(y,y*.8+sin(fly*9.+k1*6.)*1.2,fly), mix(zz,zz*.9,fly));
  c.y=max(c.y-d*d*17., uFloor+.05+.5*k2*k3); c.x-=d*(.4+1.6*k1); c.x+=thr*16.; c.yz*=1.+thr*.5;
  if(uGo<=.001) { gl_Position=vec4(2.,2.,2.,1.); return; }
  vN=wn; vec3 w=c+w0; vF=dot(wn,cameraPosition-w); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`;function ff(i,t,e,n){let s=Ie(91),r={uText:{value:pu()},uHot:{value:new X(...w.HOT)},uTick:{value:0},uGo:{value:0},uDie:{value:0},uBul:{value:0},uFloor:{value:n},uX0:{value:e}},o=new Bn(1,1,12,1),a=new ri;a.index=o.index,a.attributes.position=o.attributes.position,a.attributes.uv=o.attributes.uv;let u=new Float32Array(t*4),l=new Float32Array(t*2),c=new Float32Array(t*4);for(let f=0;f<t;f++)u.set([s(),s(),s(),s()],f*4),l.set([1+f%27,0],f*2),c.set([-3.5+7*(f*.618%1),-3.9+7.8*((f*.7549+.3)%1),3.4+s()*1.8,f/t],f*4);let m=(f,g,x)=>a.setAttribute(f,new On(g,x));m("iS",u,4),m("iH",l,2),m("iD",c,4),a.instanceCount=t,a.boundingSphere=new Un(new X,1e5);let h=new zt(a,i.mat(Ox,ar,{side:ge},r));return h.frustumCulled=!1,h.renderOrder=7,{mesh:h,set(f,g,x,p){r.uGo.value=f,r.uDie.value=g,r.uBul.value=x,r.uTick.value=p}}}var Vt=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Rt=(i,t,e)=>Vt((i-t)/(e-t)),Bx=i=>i*i*(3-2*i),it=(i,t,e)=>Bx(Rt(i,t,e)),j=(i,t,e)=>i+(t-i)*e,Rn=(i,t=1.7)=>{let e=Vt(i)-1;return 1+(t+1)*e*e*e+t*e*e};function de(i){let t=i.length,e=i[0].length,n=[];for(let s=1;s<e;s++){let r=[],o=new Array(t).fill(0);for(let a=0;a<t-1;a++)r.push((i[a+1][s]-i[a][s])/(i[a+1][0]-i[a][0]));for(let a=1;a<t-1;a++)o[a]=r[a-1]*r[a]<=0?0:2*r[a-1]*r[a]/(r[a-1]+r[a]);n.push(o)}return s=>{s=Vt(s,i[0][0],i[t-1][0]);let r=0;for(;r<t-2&&s>i[r+1][0];)r++;let o=i[r+1][0]-i[r][0],a=(s-i[r][0])/o,u=a*a,l=u*a,c=[];for(let m=1;m<e;m++)c.push((2*l-3*u+1)*i[r][m]+(l-2*u+a)*o*n[m-1][r]+(-2*l+3*u)*i[r+1][m]+(l-u)*o*n[m-1][r+1]);return c}}var mu=Math.PI/180,pf=new xi(0,0,0,"YXZ"),mf=new X;function tn(i,t,e=0,n=0){let[s,r,o,a,u,l,c,m]=t,h=u*mu+Math.sin(n*.31)*.006*e,f=l*mu+Math.sin(n*.23+1)*.01*e;mf.set(Math.sin(f)*Math.cos(h),Math.sin(h),Math.cos(f)*Math.cos(h)),i.position.set(s,r,o).addScaledVector(mf,a),pf.set(-h,f,m*mu),i.quaternion.setFromEuler(pf),i.fov=c,i.updateProjectionMatrix(),i.updateMatrixWorld()}var zx={wide:de([[0,1.2,0,-5.6,36,90,0,28,0],[.04,1.2,0,-5.6,36,90,0,28,0],[.16,1.3,1.6,-3.9,35,63,7,29,-2],[.5,1.3,2.5,-3.2,34,59,10,29,-3],[.56,1.2,3,-2.9,34,54,14,29,-3],[.68,1,4.6,-2.2,33,24,32,30,-1],[.82,1.1,5,-1.4,30.5,4,25,30,0],[1,2.3,5.15,-1,27,-4.8,15,30,0]]),tall:de([[0,.9,0,-4.9,38,90,0,31,0],[.04,.9,0,-4.9,38,90,0,31,0],[.16,.9,1.6,-3.4,40,62,7,31.5,-2],[.5,.9,2.4,-2.9,40,58,10,32,-3],[.56,.8,2.9,-2.8,40.5,53,14,32,-3],[.68,.6,4.4,-2.2,39.5,24,30,32,-1],[.82,.45,4.9,-1.4,37,5,23,32,0],[1,.55,5.75,-1,33.5,-5.3,13,32.5,0]])},ai=.478,kx=i=>i<.4?.47*it(i,.09,.4):i<.462?.47+.01*Rt(i,.4,.462):i<ai?j(.48,.63,Rt(i,.462,ai)):j(.63,1,Rt(i,ai,.62)),Cn=.5,Hx={wide:de([[0,2.3,5.15,-1,27,-4.8,15,30,0],[.24,-2,13.2,-2,30.5,-25,-9,60,-7],[Cn,-2,14.4,-2,30.8,-26.6,6,63,4]]),tall:de([[0,.55,5.75,-1,33.5,-5.3,13,32.5,0],[.24,0,14.5,-2,34,-24,-8,72,-8],[Cn,0,15.8,-2,34.4,-26,5,74,5]])},Gx={wide:de([[Cn,0,12.7,-2.3,3,-30,20,84,8],[.7,0,12.8,-2.3,3,-34,62,84,-5],[.79,0,13.6,-2.3,5.4,8,84,74,-9],[.89,.05,11.4,-2.3,9.5,74,104,58,-4],[1,.12,8.95,-2.3,.5,88,130,52,0]]),tall:de([[Cn,0,12.9,-2.3,3,-36,20,92,8],[.7,0,13,-2.3,3,-40,60,92,-5],[.79,0,13.8,-2.3,6.4,8,80,82,-9],[.89,.05,11.4,-2.3,10.5,74,100,62,-4],[1,.12,8.95,-2.3,.42,88,126,58,0]])},jr=class{constructor(t,e){this.E=t;let n=this.scene=new Ni,s=t.decal.box,r=this.kit=rr(s),o=(A,I,T,D)=>{let O=new zt(A,I);return O.frustumCulled=!1,O.renderOrder=T,D&&O.layers.enable(1),n.add(O),O},a=[];for(let A=-9;A<6.4;A+=1.9)a.push(A);for(let A=6.6;A<9.2;A+=.2)a.push(A);for(let A of[12,18,26,36,48,70,100])a.push(A);let u=[],l=[],c=10;a.forEach(A=>{for(let I=0;I<=c;I++)u.push(-70+140*I/c,A,0)});for(let A=0;A<a.length-1;A++)for(let I=0;I<c;I++){let T=A*(c+1)+I;l.push(T,T+1,T+c+2,T,T+c+2,T+c+1)}let m=new ze;m.setAttribute("position",new je(u,3)),m.setIndex(l),this.page=o(m,t.page(),0),this.fill=o(r.merged(),t.fill(),1,!0),this.hull=o(r.geometry("round"),t.hull(),2),this.line=o(an(r.lines),t.line(),6);let h=(A,I,T,D,O)=>{let H=Qi(t.figMats(O,T),s,A);return H.home=[I,T,D],H.root.position.set(I,.02,T),H.root.rotation.y=D,n.add(H.root),H.root.traverse(F=>{F.isMesh&&F.material===H.mats[0]&&F.layers.enable(1)}),H};this.boss=h({coat:w.dark,trousers:w.woodD,scarf:w.trim},2,1.75,.25,0),this.runner=h({coat:w.mid,trousers:w.dark,glasses:!0,apron:w.trim},-3.3,2.5,.5,.2);let f=new ue(8);f.jit=.02;for(let A=0;A<5;A++)f.box(f.j(0,.03),A*.1,f.j(0,.03),.66,.1,.5,w.trim,{lw:1.8,uvT:s.news});let g=this.runner;this.stack=new Yt;let x=new zt(f.merged(),g.mats[0]),p=new zt(an(f.lines,{order:!1}),g.lineMat);x.layers.enable(1),p.renderOrder=6,x.frustumCulled=p.frustumCulled=!1,this.stack.add(x,p),g.body.add(this.stack),this.stack.position.set(0,.6,.52);let d=new ue(9);d.lathe(0,0,0,[[.02,0],[.21,.03],[.2,.2],[.11,.4],[.02,.46]],10,w.ink,{sz:1.1}),d.ball(0,.5,.06,.16,w.ink,{seg:9,n:6});for(let A of[-1,1])d.lathe(A*.09,.58,.05,[[.07,0],[.005,.16]],5,w.ink),d.ball(A*.06,.52,.2,.028,w.paper,{seg:6,n:4,hull:!1,win:1});let _=t.figMats(.4,.9)();this.cat=new zt(d.merged(),_.solid[0]),this.cat.position.set(-.55,.52,1.12),this.cat.frustumCulled=!1,n.add(this.cat);let b=new ue(2);b.tube([[0,.06,0],[.2,.02,.06],[.32,-.18,.1],[.28,-.42,.12],[.4,-.52,.12]],[.05,.03],w.ink),this.tail=new zt(b.merged(),_.solid[0]),this.tail.position.set(-.45,.52,1.3),this.tail.frustumCulled=!1,n.add(this.tail);let y=new ue(4);y.ball(0,0,0,.5,w.snow,{seg:10,n:7});let E=y.merged(),S=t.figMats(.5,0)();this.smoke=[0,1,2,3,4].map(()=>{let A=new Yt;return S.solid.forEach(I=>{let T=new zt(E,I);T.frustumCulled=!1,A.add(T)}),n.add(A),A});let v=e?110:220,M=new Float32Array(v*3);for(let A=0;A<v;A++)M.set([(r.R()-.5)*40,r.R()*24,r.R()*26-6],A*3);let L=new ze;L.setAttribute("position",new Le(M,3)),this.snow=o(L,t.mat("uniform float uTime,uPx; uniform vec2 uRes; uniform float uNight; void main(){ vec3 p=position; p.y=mod(p.y-uTime*(.5+fract(p.x*7.)*.5),24.); p.x+=sin(uTime*.5+p.z*3.)*.5; vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=uPx*clamp(70./-v.z,1.6,7.)*(.6+fract(p.z*9.)*.7)*uNight; }","precision highp float; uniform vec3 uPaper; void main(){ vec2 q=gl_PointCoord-.5; if(length(q)>.46) discard; gl_FragColor=vec4(uPaper*.86,1.); }"),8),this.snow.isPoints=!0,n.remove(this.snow),this.snow=new vs(L,this.snow.material),this.snow.frustumCulled=!1,this.snow.renderOrder=8,n.add(this.snow),this.strips=new dl(t,e?900:1500,e?9:12),n.add(this.strips.mesh),this.first=this.strips.free(0),n.add(this.first),this.big=this.strips.big("\u53CD\u8F6C\u4E86\u53C8\u53CD\u8F6C"),n.add(this.big),this.bm=new ce,this.bm2=new ce;let R=[];for(let[A,I,T,D,O]of[[-3.6,.9,2.5,4.3,5],[3.9,.9,-1.1,.5,5],[0,1.4,1.1,2.05,4]])for(let H=0;H<O;H++){let F=T+(D-T)*H/(O-1),z=.5,U=1.5+H%2*.8,k=Math.cos(F),q=Math.sin(F);R.push({pts:[[A+k*z,.1,I+q*z],[A+k*U,.1,I+q*U]],w:6,delay:0,zb:0,chalk:0,rank:5})}this.popU={uDraw:{value:0},uLineA:{value:1},uRise:{value:1}},this.pop=o(an(R,{order:!1}),t.line({},this.popU),9),this.tgt=new X(.6,3,-1),this.lampBase=[[1.7,1.5,1,3.5],[-1,1.2,1.4,3.1],[-4.4,4.7,1.7,5.6],[3.4,1.6,-3.3,2]],this.key=""}update(t,e,n,s,r,o){this.bg=n>.1?1521981:1058346;let a=this.E.u,u=Math.floor(s*8),l=u/8,c=n>0;tn(t,c?(n<Cn?Hx:Gx)[r](n):zx[r](e),c?j(1,0,it(n,.7,.9)):it(e,.8,1),s);{let W=c?0:Math.exp(-Math.max(0,e-ai)*90)*(e>=ai?1:0);W>.01&&(t.position.y+=Math.sin(e*2600)*.35*W,t.position.x+=Math.cos(e*3100)*.22*W,t.updateMatrixWorld())}t.near=c&&n>=Cn?.08:1,t.far=220,t.updateProjectionMatrix(),a.uRise.value=kx(e),a.uFold.value=j(0,1,Rn(it(e,.3,.72),.5)),a.uPaint.value=it(e,.58,.8),a.uFlood.value=Math.pow(Rt(e,.59,.87),1.5),a.uNight.value=it(e,.66,.82),a.uHatch.value=it(e,.12,.34),a.uHullBack.value=.03+.22*it(e,.12,.2)*(1-it(e,.38,.45));let m=Rt(e,.82,.925),h=m<=0?0:m<.25?1:m<.4?0:m<.55?.9:m<.62?.2:1,f=o?1:1+(Math.sin(u*12.9)>.93?-.05:0);this.lampBase.forEach((W,ct)=>{let rt=Vt(Rt(e,.82+ct*.02,.93+ct*.015)*3);a.uLamp.value[ct].set(W[0],W[1],W[2],W[3]*(ct===2?h*f:Rn(rt)))});let g=c?it(n,0,.2):0,x=Math.sin(l*5),p=Math.abs(Math.sin(l*5));this.boss.pose({R:[.6+.05*x,j(1.32,1.6,g)+.07*x,.12],L:[-.5,.56,.16],hop:.02*p+(c?0:.5*Math.sin(3.14159*Rt(e,ai,ai+.045))),tilt:-.05+.03*x,nod:-.05-g*.5,turn:-.15+g*.1,cock:.05*x});let d=c?1:it(e,.88,.96)*0,_=l*9,b=this.runner,y=b.home;b.pose({L:[-.34,.7,.5],R:[.34,.7,.5],elbow:.2,fl:[-.19,Math.max(0,Math.sin(_))*.22*d,.02+Math.cos(_)*.26*d],fr:[.19,Math.max(0,-Math.sin(_))*.22*d,.02-Math.cos(_)*.26*d],hop:.03*p+d*.05*Math.abs(Math.sin(_)),lean:.04+.12*d,nod:-.04,turn:.22*Math.sin(l*.9),tilt:.03*x});let E=s*.09%1,S=E<.5?1:-1,v=c?j(y[0],j(-3.6,.6,E<.5?E*2:2-E*2),it(n,0,.08)):y[0];if(b.root.position.set(v,.02,y[1]),b.root.rotation.y=c?S*1.35:y[2],this.stack.visible=!(c&&n>=Cn),c&&n>=Cn){let W=220*Math.PI/180,ct=1.55,rt=Math.sin(l*6);b.root.position.set(-.05+3*Math.sin(W),11.02,-2.3+3*Math.cos(W)),b.root.rotation.y=W+Math.PI,b.root.scale.setScalar(ct),b.pose({L:[-.62-.06*rt,1.62+.1*rt,.22],R:[.58+.05*rt,1.7-.12*rt,.2],elbow:.22,fl:[-.3,.14+.05*rt,.5],fr:[.3,.14-.05*rt,.5],flr:-.5,frr:-.5,nod:-.32,turn:.25*Math.sin(l*1.3),tilt:.07*Math.sin(l*3)});let ht=b.root.position;this.strips.u.uFace.value.set(ht.x,ht.y+1.9,ht.z,1.9*(1-it(n,.72,.8))),a.uLamp.value[3].set(-1.4,13.6,-3.2,5.2)}else b.root.scale.setScalar(1),this.strips.u.uFace.value.w=0;this.tail.rotation.z=Math.sin(l*2.2)*.22,this.cat.rotation.y=.2*Math.sin(l*.7),this.smoke.forEach((W,ct)=>{let rt=(l*.11+ct/5)%1,ht=a.uNight.value<.5?0:1;W.visible=ht>0,W.position.set(2.15+rt*rt*2.4+Math.sin(rt*9+ct)*.15,8.95+rt*3.4,-3.7),W.scale.setScalar(Math.max(.001,ht*(.35+rt*1)*(1-it(rt,.72,1))))});let M=c?1+Rt(n,.01,.12):Rt(e,.89,1),L=this.first;L.visible=M>0&&M<1.99;let R=r==="tall",A=Vt(M),I=Math.max(0,M-1),T=Math.sin(A*4.6+.4),D=R?1.5:5.6,O=R?13.1:10.9,H=D+(1-A)*(T*3.2+1.5),F=j(R?19:17.5,O,Math.pow(A,.85));L.position.set(j(H,.1,it(I,0,.7))+Math.sin(s*.9)*.12*(1-I),j(F+Math.sin(I*3.1)*1.2,9.6,it(I,.35,1))+Math.sin(s*1.3)*.08,j(1.6,-2.3,it(I,0,.8))),L.rotation.set(-.1+Math.sin(s*.8)*.1,.15+Math.sin(s*.6)*.16,.1+.28*Math.cos(A*4.6+.4)*(1-A*.6)+Math.sin(s*.9)*.06+I*1.5),L.scale.setScalar((R?4.6:5)*(1-it(I,.5,1)*.75)),L.curl.set(.7,.55,l*3,0);let z=c?Rt(n,Cn-.06,Cn+.06):0,U=this.big;if(U.visible=z>0&&z<1,U.visible){let W=t.aspect,ct=2.2,rt=Math.tan(t.fov*Math.PI/360)*ct,ht=rt*W,mt=Math.max(15,ht*5),Lt=r==="tall"?.16:.11,pe=(rt*Math.cos(Lt)+ht*Math.sin(Lt))*2.5/.17,Pt=j(ht+mt/2+.5,-ht-mt/2-.5,z);U.matrixAutoUpdate=!1,U.matrix.copy(t.matrixWorld).multiply(this.bm.makeTranslation(Pt*Math.cos(Lt),Pt*Math.sin(Lt)*-1,-ct)).multiply(this.bm2.makeRotationZ(-Lt)).multiply(this.bm2.makeScale(mt,pe,1)),U.curl.set(.02,.01,z*9,0)}let k=c?1:Rt(e,ai-.004,ai+.055);this.pop.visible=k>0&&k<1,this.popU.uDraw.value=Rn(Vt(k*2.2),.5),this.popU.uLineA.value=1-it(k,.45,1);let q=this.strips.u;q.uTick.value=u,q.uRain.value=c?Math.pow(it(n,.02,.32),1.3):0,q.uSuck.value=n*1.3;let et=c&&n>=Cn;q.uBig.value=et?j(1.35,1.7,it(n,.74,.86)):r==="tall"?2.3:1.9,et?q.uClear.value.set(j(1.6,.6,it(n,.76,.9)),j(5.5,1.6,it(n,.76,.9))):q.uClear.value.set(0,0),q.uSpread.value=r==="tall"?1:1.45,q.uHeroA.value=c?it(n,.16,.3)*(1-it(n,.66,.76)):0,q.uHalf.value=Math.tan(t.fov*Math.PI/360),q.uCamW.value.copy(t.matrixWorld),this.strips.mesh.visible=c,this.snow.visible=a.uNight.value>.3,this.scene.updateMatrixWorld(!0);let ft=a.uRise.value.toFixed(4)+(n<.75?u:"x");ft!==this.key&&!(a.uHatch.value<=0)&&(this.key=ft,this.E.shadow(this.scene,this.tgt,15))}};var Vx={boss:{coat:w.dark,trousers:w.woodD,scarf:w.trim},runner:{coat:w.mid,trousers:w.dark,glasses:!0,apron:w.trim},scholar:{coat:w.stone,trousers:w.dark,glasses:!0,scarf:w.dark},shouter:{coat:w.wall2,trousers:w.door,apron:w.roof}},Pn=class{constructor(t){this.E=t,this.scene=new Ni,this.bg=1058346,this.one={uDraw:{value:1},uRise:{value:1}}}indoor(t,e=1){let n=this.E.u;n.uRise.value=1,n.uPaint.value=4,n.uNight.value=e,n.uHatch.value=1,n.uShadowOn.value=0,n.uDraw.value=1,n.uDrawn.value=1,n.uHullShow.value=1,n.uHullBack.value=.03,n.uFlood.value=1,n.uFold.value=1,n.uMis.value=1,n.uLineA.value=1;for(let s=0;s<4;s++){let r=t[s];r?n.uLamp.value[s].set(r[0],r[1],r[2],r[3]):n.uLamp.value[s].w=0}}mats(){return this._m||={fill:this.E.fill(),hull:this.E.hull(),line:this.E.line({},this.one)}}put(t,{dyn:e=!1,to:n=this.scene,o:s=1,order:r=!1,M:o}={}){if(e&&!this._d){let c=this.E.figMats(0,0)();this._d={fill:c.solid[0],hull:c.solid[1],line:c.line}}let a=o||(e?this._d:this.mats()),u=new Yt,l=(c,m,h)=>{let f=new zt(c,m);return f.frustumCulled=!1,f.renderOrder=h,u.add(f),f};return(t.flat.p.length||t.round.p.length)&&l(t.merged(),a.fill,s),t.round.p.length&&l(t.geometry("round"),a.hull,s),t.lines.length&&l(an(t.lines,{order:r}),a.line,s+5),n.add(u),u}kit(t,e,n){let s=new ue(t);return s.jit=.03,e(s),this.put(s,n)}fig(t,e,n,s,r,o=1,a=this.scene){let u=Qi(this.E.figMats(0,0),this.E.decal.box,Vx[t]);return u.root.position.set(e,n,s),u.root.rotation.y=r,u.root.scale.setScalar(o),a.add(u.root),u.root.traverse(l=>{l.isMesh&&(l.renderOrder=l.material===u.lineMat?8:3)}),u}};var ve={f0:.165,slam:.212,die:.262,hero:.285,cut:.335,lamp:.725},en=[0,17,34],gu=[.27,.46,.65],Wx=de([[0,-17.5],[.08,-10.5],[.24,-1.5],[gu[0],0],[.31,2.6],[.43,15.4],[gu[1],17],[.5,19.6],[.62,32.4],[gu[2],34],[.7,38.2],[.8,39.6],[.88,40.1],[1,40.8]]),Xx={tall:de([[0,2.4,-1.6,9,2,-62,56,6],[.12,1.6,-2,13,3,-40,52,3],[.27,1.2,-2.2,13.6,4,-34,52,-2],[.46,1,-2.3,13.2,7,-46,52,3],[.65,.8,-2.1,12.6,3,-30,52,-3],[.71,-.8,-1.75,15.8,2,-14,50,-2],[.87,-1,-1.7,14.8,2,-10,50,1],[.95,0,0,11,0,0,50,0],[1,0,0,11,0,0,50,0]]),wide:de([[0,3.4,-1.15,9,2,-64,48,6],[.12,3.2,-1.75,13,3,-40,46,3],[.27,2.6,-1.95,13.6,4,-32,46,-2],[.46,2.4,-2.15,13.6,7,-44,46,3],[.65,2.2,-1.95,13,3,-28,46,-3],[.71,-1.4,-1.9,16,2,-20,44,-2],[.87,-1.9,-1.8,14.6,2,-13,44,1],[.95,0,0,11,0,0,44,0],[1,0,0,11,0,0,44,0]])},fe=-6,fl=class extends Pn{constructor(t,e){super(t);let n=t.decal.box,s=Ie(12);this.kit(41,o=>{o.quad([-30,fe,3],[64,fe,3],[64,fe,-9],[-30,fe,-9],w.snow),o.quad([-30,fe-.5,5],[64,fe-.5,3],[64,fe,3],[-30,fe,5],w.stone,{dark:.3});let a=(u,l,c)=>{for(let m=-30;m<64;m+=8)o.line([[m,u+o.j(0,.04),l],[m+4,u+o.j(0,.04),l],[m+8.2,u,l]],c)};a(fe,3,3),a(fe-.5,3,2.4),a(fe,-9,2);for(let u=-28;u<64;u+=4)o.line([[u,fe+.01,3],[u,fe+.01,-9]],1.2);o.quad([-40,fe,-9],[74,fe,-9],[74,13,-9],[-40,13,-9],w.far);for(let u=0;u<9;u++){let l=-23+u*9.6;o.panel([l,1.2,-8.95],[1,0,0],[0,1,0],2.7,5.8,w.mid,{lw:3}),o.panel([l,1.2,-8.9],[1,0,0],[0,1,0],2.1,5.2,w.wallR,{lw:2.4,win:.85}),o.line([[l,-1.4,-8.8],[l,3.8,-8.8]],2);for(let c of[-.1,1.7])o.line([[l-1.05,c,-8.8],[l+1.05,c,-8.8]],2);o.box(l,-1.75,-8.7,2.9,.22,.5,w.mid,{lw:2})}for(let u=0;u<8;u++){let l=-18.3+u*9.6;o.box(l,fe,-8.2,4.4,3+u%3*.5,1.3,w.door,{lw:2.6});for(let c=0;c<6;c++)o.box(l-1.6+c*.62,fe+3+u%3*.5,-8,.46,.7+o.R()*.7,.8,[w.mid,w.far,w.kraft,w.trim][o.R()*4|0],{lw:1.6,lean:o.j(0,.06)})}o.tube([[-40,6.4,-6],[74,6.4,-6]],.42,w.roof),o.tube([[-40,5.3,-6.6],[74,5.3,-6.6]],.2,w.door);for(let u=-30;u<70;u+=7)o.box(u,5,-6.1,.3,2.2,.3,w.dark,{lw:1.8});o.lathe(-17.6,.2,0,[[2.7,-.2],[3,0],[3,.5],[2.6,.6],[2.6,14]],20,w.tin,{m:u=>[-u[1],u[0],u[2]],rings:[[1,4],[2,3],[3,2.6]]}),o.lathe(-17.6,.2,0,[[.05,7],[2.62,0]],20,w.ink,{m:u=>[-u[1],u[0],u[2]],hull:!1}),en.forEach((u,l)=>{o.line([[u+8,13,-2],[u+8,6.6,-2]],2.6),o.lathe(u+8,5.4,-2,[[1.5,0],[1.2,.35],[.25,1.1],[.1,1.3]],14,w.dark,{rings:[[0,3]]}),o.ball(u+8,5.3,-2,.42,w.lamp,{win:1,seg:10})})}),this.gate=en.map((o,a)=>{let u=this.kit(51+a,l=>{for(let x of[-1,1])l.box(0,-4.25,x*4.375,.77,8.5,.55,w.wall2,{lw:4.6}),l.box(0,x>0?3.7:-4.25,0,.77,.55,8.2,w.wall2,{lw:4.6}),l.box(0,fe,x>0?2.6:-4.3999999999999995,1.6,-4.25-fe,.9,w.mid,{lw:3.4});if(a){let x=[4,9,18][a],p=[4,8,16][a],d=[5.5,3.4,2.2][a];l.with({chalk:1},()=>{for(let _=1;_<x;_++){let b=-4.1+8.2*_/x;l.line([[0,-3.7,b+l.j(0,.05)],[0+l.j(0,.08),0,b+l.j(0,.05)],[0,3.7,b]],d)}for(let _=1;_<p;_++){let b=-3.7+7.4*_/p;l.line([[0,b,-4.1],[0+l.j(0,.08),b+l.j(0,.05),0],[0,b,4.1]],d)}})}l.lathe(-.5,5,3.2,[[.02,0],[.95,0],[.95,.16],[.02,.16]],18,w.trim,{m:x=>[-x[1],x[0],x[2]],rings:[[1,3],[2,2]]}),l.tube([[0,4.1000000000000005,3.2],[-.4,5,3.2]],.09,w.dark);let g=n["n"+(a+1)];l.quad([-.7,4.45,2.65],[-.7,4.45,3.75],[-.7,5.550000000000001,3.75],[-.7,5.550000000000001,2.65],w.trim,{uv:g})},{dyn:!0});return u.position.x=o,u}),this.net=this.kit(55,o=>{o.jit=0;let a=3.7,u=4.1,l=(m,h)=>.02+Math.cos(m/a*1.5708)*Math.cos(h/u*1.5708),c=5;for(let m=1;m<c;m++){let h=-u+2*u*m/c,f=-a+2*a*m/c,g=[],x=[];for(let p=0;p<=10;p++){let d=-1+p/5;g.push([l(d*a,h),d*a,h]),x.push([l(f,d*u),f,d*u])}o.tube(g,.13,w.paper,{seg:6,win:1}),o.line(g.map(p=>[p[0]+.1,p[1],p[2]+.16]),7),o.line(g.map(p=>[p[0]+.1,p[1],p[2]-.16]),5),o.line(x.map(p=>[p[0]+.1,p[1]-.16,p[2]]),7),o.line(x.map(p=>[p[0]+.1,p[1]+.16,p[2]]),5),o.tube(x,.13,w.paper,{seg:6,win:1});for(let p=1;p<c;p++)o.ball(l(f,-u+2*u*p/c),f,-u+2*u*p/c,.25,w.paper,{seg:7,n:5,win:1})}},{dyn:!0,to:this.gate[0],o:9}),this.splat=ff(t,e?120:170,en[0],fe),this.scene.add(this.splat.mesh),this.dust=this.kit(57,o=>{for(let a of[-1,1])for(let u=0;u<7;u++){let l=.12+u*.17,c=1+u%2*.35;o.line([[a*(1+Math.cos(l)*.7),fe+Math.sin(l)*.9+.1,3],[a*(1.2+Math.cos(l)*2.6*c),fe+Math.sin(l)*2.6*c+.1,3.2]],7,{chalk:1})}},{dyn:!0,o:12}),this.beam=this.kit(58,o=>{let u=(c,m,h,f)=>o.quad([-m,fe+.02,h],[m,fe+.02,h],[c,13,h],[-c,13,h],f,{win:1});u(1.5,4.9,-3.2,w.roof),u(1,3.8,-3.1,w.mid),u(.55,2.6,-3,w.wallR);for(let c of[-1,1])for(let m=0;m<7;m++){let h=-4.6+m*2.2,f=4.9-(h-fe)/19*3.4;o.line([[c*f,h,-2.9],[c*(f-.35-m%3*.3),h+.5,-2.9]],5)}let l=(c,m,h,f,g)=>o.poly(Array.from({length:22},(x,p)=>{let d=-p/22*6.2832;return[Math.cos(d)*c*(1+.03*Math.sin(p*5)),h,Math.sin(d)*m-.6]}),f,{win:1,lw:g});l(4.7,3,fe+.03,w.wall2,3),l(3.3,2,fe+.05,w.paper,0)},{dyn:!0,o:1}),this.lampO=this.kit(59,o=>{o.lathe(0,0,0,[[1.9,0],[1.5,.5],[.4,1.5],[.15,1.8]],18,w.paper,{rings:[[0,5]]}),o.ball(0,.05,0,.8,w.lamp,{win:1,seg:12}),o.line([[0,1.8,0],[0,9,0]],5)},{dyn:!0,o:2}),this.keep=this.fig("runner",36.7,fe,2.2,.75,2.15),this.post=this.kit(43,o=>{for(let a=0;a<3;a++){let u=-8.5+a*15.2;o.box(u,fe-9,5.6,.7,26,.7,w.ink,{lw:0})}}),this.a=this.fig("runner",en[0],4.25,-1.4,-1.45,1.5),this.b=this.fig("boss",en[1],4.25,-1.6,-1.45,1.5),this.c=this.fig("scholar",en[2],4.25,-1.5,-1.45,1.5),this.S=df(t,e?280:460,en,fe),this.scene.add(this.S.mesh,this.S.hero);let r=[]}update(t,e,n,s,r){let o=Math.floor(n*8),a=o/8,u=Wx(e)[0],l=I=>Math.exp(-Math.pow((u-en[I])/2.2,2)),c=Math.max(l(0),l(1),l(2)),m=.25*Math.sin(u*.55)+.1*Math.sin(n*2.1),h=.3*Math.sin(u*.31);this.indoor([[u+.4,m+1.6,2.4,5.2],...en.map(I=>[I+8,3.6,-2.4,8.8])],.62);let f=(I,T,D={})=>{let O=l(T),H=Math.sin(a*9+T);I.pose({L:[-.42,.95,.52],R:[.46,.85+.25*H*(.3+O),.5],elbow:.2,fl:[-.24,-.12+.08*H,.42],fr:[.24,-.12-.08*H,.42],flr:-.4,frr:-.4,nod:.42,turn:Vt((u-en[T])*.12,-.6,.6),lean:.16,hop:-.36,...D})};f(this.a,0),f(this.b,1),f(this.c,2);let g=e>=ve.f0&&e<ve.cut,x=s==="wide",p=[Math.pow(Rt(e,ve.slam-.022,ve.slam),2.2),...[1,2].map(I=>Math.pow(Rt(u,en[I]-6.4,en[I]-3.4),2.4))];e<ve.f0&&(p[0]=0);let d=0,_=null;this.gate.forEach((I,T)=>{I.position.y=(1-p[T])*15;let D=T?Rt(u,en[T]-3.4,en[T]-.4):Rt(e,ve.slam,ve.slam+.03);D>0&&D<1&&(d=Math.max(d,Math.exp(-D*5)*(T?.5:1)),g||(_=[en[T],D]))}),this.dust.visible=!!_&&!r,_&&(this.dust.position.set(_[0],0,0),this.dust.scale.set(.7+_[1],1,1));let b=Rt(e,ve.f0,ve.die),y=Rt(e,ve.die,ve.cut+.02),E=e<ve.slam?.12:.12+1.15*it(e,ve.slam+.004,ve.slam+.026)*(1-.75*it(e,ve.die,ve.die+.05))+.16*Math.sin((e-ve.slam)*420)*Math.exp(-(e-ve.slam)*55);this.net.scale.x=E,this.splat.mesh.visible=g,this.splat.set(b,y,E,o),this.S.mesh.visible=!g,this.post.visible=!g,this.S.set({hx:u+9*it(e,.665,.72),tick:o,t:n});let S=Xx[s](e),v=e>=ve.lamp,M=it(e,.675,.7);if(this.beam.visible=v,this.beam.position.set(u,0,0),this.lampO.visible=e>.66,this.lampO.position.set(u,6.6,-2.8),this.keep.root.visible=e>.55,e>.66){let I=this.E.u.uLamp.value;v?(I[0].set(u,m+1,3.4,7.5),I[1].set(36.9,-3.4,5,5),I[2].set(u,fe+1,1,4.5),I[3].w=0):(I[0].w*=1-.7*M,I[3].w*=1-M),this.E.u.uNight.value=v?.8:j(.62,1,M)}{let I=Math.sin(a*3),T=this.keep;T.root.rotation.y=v?.95:.3,T.pose(v?{L:[-.62,1.3,.05],R:[.4,1.62+.03*I,.3],elbow:.2,nod:-.42,turn:.1,tilt:.1,hop:.02*Math.abs(I)}:{L:[-.62,1.3,.05],R:[.42,.6,.2],nod:.1,turn:.5*Math.sin(a*1.4)})}if(g){let I=Rt(e,ve.f0,ve.cut),T=x?6:8.3;tn(t,[en[0],-.1,0,T+1.2*(1-it(e,ve.f0,ve.slam))+1*E,0,90,46,j(-4,4,I)],.4,n)}else tn(t,[u+S[0],m*.5+S[1],0,S[2],S[3],S[4],S[5],S[6]],1,n);d>.01&&!r&&(t.position.y+=Math.cos(e*1900)*.34*d,t.position.z+=Math.sin(e*1500)*.12*d),t.near=.15,t.far=90,t.updateProjectionMatrix(),t.updateMatrixWorld();let L=this.S.hero,R=Math.pow(Rt(e,.86,1),2.6),A=it(e,.72,.88);if(L.position.set(u,m,j(h,1.5,R)),L.rotation.set(.12*Math.sin(n*1.6)*(1-R),j(-.55,0,A)+.15*Math.sin(u*.5)*(1-A),-.05+.1*Math.sin(u*.7)*(1-A)-.08*R),L.scale.setScalar(j(j(s==="tall"?4.4:5.2,s==="tall"?4.6:6.4,A),s==="tall"?95:90,R)),this.S.blank.value=it(e,.93,.975),g){let I=Rt(e,ve.hero,ve.cut),T=it(I,.25,.75),D=t.position.x-en[0],O=Math.tan(23*Math.PI/180)*t.aspect*2;L.visible=I>0;let H=j(-3,D-(x?3.6:4.6),1-Math.pow(1-I,2));L.position.set(en[0]+H,-.1+.5*Math.sin(I*3),0),L.rotation.set(.05,T*Math.PI/2,-.1+.06*Math.sin(a*5)),L.scale.setScalar(j(2.4,(x?3.6:4.6)*O*.94,T)),L.curl.set(.5,1.2-.7*T,a*7,0)}else L.visible=!0;L.curl.set(.7*(1-A*.6)*(1-R),(.8+.9*c)*(1-R),a*5,0),this.scene.updateMatrixWorld(!0)}};var bi=(()=>{let i=[],t=.13,e=.058;for(let n=0;n<15;n++)i.push([t,n%2]),t+=e,e=Math.max(.0105,e*.82);return i})(),Oe={hush:bi[bi.length-1][0]+.035,hmm:.635,merge:.8,dark:.955},pl=[.17,.235,.29,.335,.37,.4,.425,.445,.46].map((i,t)=>[i,t%2?0:1]),qx={tall:de([[0,0,0,0,3.4,90,0,40,-14],[.1,0,0,0,17.5,82,0,40,-8],[.3,0,0,.1,17.2,74,-7,40,4],[Oe.hush,0,0,.1,15.8,76,8,40,-5],[.6,0,0,0,17.4,88,0,40,0],[.7,0,0,0,15,90,0,40,0],[Oe.merge,0,0,.3,11.2,90,0,40,0],[.93,0,0,.3,10.6,90,0,40,0],[1,0,0,.3,10.6,90,0,40,0]]),wide:de([[0,0,0,0,3.4,90,0,40,-14],[.1,0,0,.3,13.2,78,0,40,-8],[.3,0,0,.4,13,66,-9,40,4],[Oe.hush,0,0,.4,12,70,9,40,-5],[.6,0,0,0,13.4,88,0,40,0],[.7,0,0,0,12,90,0,40,0],[Oe.merge,0,0,0,8.4,90,0,40,0],[.93,0,0,0,7.6,90,0,40,0],[1,0,0,0,7.6,90,0,40,0]])},Yx={wide:de([[.12,0,-.3,-.65,15,39,-12,40,-1],[.24,-.32,.03,-.9,13.65,41,-15,39,0],[.46,.15,.18,-1.25,12.65,45,-8,39,1],[.76,.12,.02,-1.05,13.2,40,-3,39,0]]),tall:de([[.12,-1.94,-.2,-1.2,18,42,0,42,-1],[.28,-1.85,-.07,-1.3,17.8,43,-3,42,0],[.39,.2,.02,-1.5,18,45,1,42,0],[.53,2.32,-.13,-1.25,18,41,4,42,0],[.76,2.38,-.1,-1.35,17.8,43,3,42,0]])},gf=`
${wn}
uniform float uBend; varying vec2 vUv; varying vec3 vW; varying float vB;
void main(){ vUv=uv; vec3 p=position; vB=uBend*(p.x*p.x*.9); p.z+=vB*.5; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,Zx=`
${wn}
${Vn}
uniform sampler2D uText, uText2; uniform vec3 uInk, uPaper, uHot; uniform float uMark; uniform vec4 uGlow; uniform mat4 uAinv; uniform float uA, uShow, uNight, uDim; varying vec2 vUv; varying vec3 vW; varying float vB;
void main(){
  float n=texture2D(uNoise,vUv*.35).r-.5, n2=texture2D(uNoise,vUv*1.7+uFrame*.06).g-.5; vec2 q=min(vUv,1.-vUv); float e=min(q.x*.9,q.y*1.2)+n*.012+n2*.004; if(e<.006) discard;
  float t=texture2D(uText,vUv).r, r=length(vW.xz-uGlow.xy)+n*.9; float lit=(1.-smoothstep(uGlow.z-.06,uGlow.z+.02,r))*uGlow.w;
  vec3 c=mix(uPaper*vec3(.60,.76,.74), uPaper*1.04, max(lit,uDim)); float al=1.; c=mix(c,uHot,texture2D(uText,vUv).g*smoothstep(0.,.06,uMark-vUv.x*.9+n*.05)*step(.5,uA));
  if(uA>.5){ vec2 a=(uAinv*vec4(vW,1.)).xz; vec2 ua=vec2(a.x+.5,.5-a.y); float in1=step(.012,min(min(ua.x,1.-ua.x),min(ua.y,1.-ua.y)));   // \u538B\u7740\u53E6\u4E00\u4EFD\uFF1A\u5BF9\u9762\u7684\u5B57\u900F\u8FC7\u6765
    c*=1.-.05*in1; c=mix(c,uInk,in1*smoothstep(.35,.6,texture2D(uText2,ua).r)*mix(.38,1.,lit)); al=mix(.86,1.,in1); }
  c=mix(c,uInk,smoothstep(.35,.6,t)*uShow);
  float fw=fwidth(vUv.x)*.9; c=mix(c,uInk,smoothstep(uPx*2.4*fw,uPx*1.2*fw,e-.006));
  vec2 g=gl_FragCoord.xy/uPx; c*=1.-(texture2D(uNoise,g/300.).b-.5)*.11; gl_FragColor=vec4(c,al);
}`;function xf(){if(ot){let s=r=>{let o=document.createElement("canvas");o.width=o.height=1024;let a=o.getContext("2d"),u=Ie(870+r);a.fillStyle="#000",a.fillRect(0,0,1024,1024),a.fillStyle=a.strokeStyle="#f00",a.textAlign="left",a.textBaseline="top",a.lineCap="round";let l=Dt.facts.find(d=>d.status==="confirmed"),c=l||Dt.facts[0],m=l?"\u5DF2\u6838\u5B9E\u8981\u70B9":c?"\u5F85\u6838\u5B9E\u4E3B\u5F20":"\u6838\u5B9E\u8981\u70B9",h=Dt.angle?.selected&&Dt.angle.title,f=Dt.editor?.readerQuestion;a.font=`66px ${Ne("Shou")}`,a.fillText(r?m:h?"\u9009\u5B9A\u89D2\u5EA6":f?"\u8BFB\u8005\u95EE\u9898":"\u9009\u9898",86,64),a.lineWidth=9,a.beginPath(),a.moveTo(84,164),a.quadraticCurveTo(460,151,937,166),a.stroke();let g=r?c?.claim:h||f||Dt.title,x=ts(g||(r?"\u7B49\u5F85\u6838\u5B9E":"\u7B49\u5F85\u9009\u9898"),9,4);a.font=`86px ${Ne("Song")}`,x.forEach((d,_)=>a.fillText(d,88,212+_*116,848)),a.lineWidth=5;for(let d=0;d<3;d++){let _=716+d*65;a.beginPath(),a.moveTo(90,_),a.quadraticCurveTo(474,_+(u()-.5)*13,926,_+(u()-.5)*7),a.stroke()}a.font=`47px ${Ne("Shou")}`,a.fillText(r?`\u5DF2\u786E\u8BA4 ${Dt.confirmed} / ${Dt.factCount}`:`\u7D20\u6750 ${Dt.sourceCount} \u4EFD`,91,930);let p=new Qe(o);return p.colorSpace=De,p.generateMipmaps=!0,p.minFilter=Ue,p.anisotropy=4,p};return[s(0),s(1)]}let i=1024,t=1024,e=ot?ts(Dt.title||"\u4ECA\u665A\u7684\u7A3F\u7B7E",7,3).map((s,r)=>[s,170+r*235,Math.min(165,920/Math.max(1,[...s].length))]):[["\u9694\u58C1\u4ED9\u4EBA\u638C",170,184],["\u5F00\u82B1\u4E86",420,250],["\u4E00\u6735\uFF0C\u521A\u521A\u597D",640,150]],n=s=>{let r=document.createElement("canvas");r.width=i,r.height=t;let o=r.getContext("2d"),a=Ie(s+3);o.fillStyle="#000",o.fillRect(0,0,i,t),o.fillStyle=o.strokeStyle="#f00",o.textAlign="center",o.textBaseline="middle",o.lineCap="round";for(let[l,c,m]of e){let h=l.length,f=i/2-(h-1)*m/2;[...l].forEach((g,x)=>{let p=f+x*m,d=m*.62;o.save(),o.beginPath(),s?(o.moveTo(p+d,c-d-3),o.lineTo(p+d,c+d),o.lineTo(p-d-3,c+d)):(o.moveTo(p-d,c+d+3),o.lineTo(p-d,c-d),o.lineTo(p+d+3,c-d)),o.closePath(),o.clip(),o.font=`${m}px ${ot?Ne():"Bao"}`,o.fillText(g,p,c+m*.03),o.restore()})}o.fillStyle="#0f0",o.globalCompositeOperation="lighter",o.beginPath(),[[62,578],[220,566],[372,574],[366,700],[210,712],[70,702]].forEach(([l,c],m)=>o[m?"lineTo":"moveTo"](l,c)),o.fill(),o.globalCompositeOperation="source-over",o.lineWidth=11;for(let l=0;l<7;l++)if(l%2===s){let c=770+l*32,m=l===6?520:930;o.beginPath();for(let h=0;h<=14;h++)o.lineTo(94+(m-94)*h/14,c+(a()-.5)*5);o.stroke()}let u=new Qe(r);return u.colorSpace=De,u.generateMipmaps=!0,u.minFilter=Ue,u.anisotropy=4,u};return[n(0),n(1)]}var ml=class extends Pn{constructor(t){super(t);let e=t.decal.box,n=Ie(8);this.kit(51,c=>{c.quad([-16,-3,16],[16,-3,16],[16,-3,-16],[-16,-3,-16],w.far);for(let x=-15;x<16;x+=1.6)c.line([[x,-2.98,16],[x+c.j(0,.1),-2.98,0],[x,-2.98,-16]],1.6);let m=(x,p,d,_,b=40,y={})=>{for(let E=0;E<b;E++){let S=E/b*6.28319,v=(E+1)/b*6.28319,M=(L,R)=>[Math.cos(R)*L,d,Math.sin(R)*L];c.quad(M(x,S),M(x,v),M(p,v),M(p,S),_,{n:[0,1,0],...y})}},h=(x,p,d,_=0,b=6.4)=>{let y=[],E=Math.ceil((b-_)*6);for(let S=0;S<=E;S++){let v=_+(b-_)*S/E;y.push([Math.cos(v)*(x+c.j(0,.02)),p,Math.sin(v)*(x+c.j(0,.02))])}c.line(y,d)};m(0,7.2,-2.96,w.door),h(7.2,-2.94,3.4),h(6.8,-2.94,1.6),c.lathe(0,-.28,0,[[3.92,0],[4.02,.12],[3.98,.26]],44,w.woodD),m(ot?0:1.42,3.98,0,ot?w.wall2:w.wall),h(3.98,.02,5),ot||h(1.42,.02,4),h(3.72,.01,1.6,.4,5.6);for(let x=0;x<26;x++){let p=x/26*6.283+c.j(0,.06),d=1.55+c.R()*.7,_=d+.5+c.R()*1.2;c.line([[Math.cos(p)*d,.01,Math.sin(p)*d],[Math.cos(p)*Math.min(3.6,_),.01,Math.sin(p)*Math.min(3.6,_)]],1.3)}ot||m(0,1.42,-1.6,w.dark,24);let f=(x,p,d,_,b,y,E)=>{c.box(x,p,d,_,.16,b,E,{lw:2.2,rot:y,jit:.02})},g=(x,p,d,_)=>{let b=_;for(let y=0;y<d;y++)b+=c.j(0,.22),f(x+c.j(0,.06),.01+y*.17,p+c.j(0,.06),.95-c.R()*.15,.68,b,[w.mid,w.trim,w.kraft,w.roof,w.wall2,w.stone][c.R()*6|0])};if(ot){g(-2.75,.85,3,.32),g(2.6,1.48,2,-.32),f(-1.98,0,2.4,.88,.64,-.15,w.mid),c.quad([-10,-3,-6.75],[10,-3,-6.75],[10,4.35,-6.75],[-10,4.35,-6.75],w.dark),c.box(0,-2.92,-6.67,20,.22,.14,w.woodD,{lw:1.5,jit:.008}),c.box(0,-.7,-6.67,20,.12,.12,w.roofD,{lw:1.1,jit:.009});for(let d=-8;d<=8;d+=2.3)c.line([[d,-2.68,-6.625],[d+.025,-.76,-6.625]],1.3);for(let d of[-2.48,-.51,.57,2.45]){let _=Math.cos(d)*3.23,b=Math.sin(d)*3.23;c.box(_,-2.94,b,.31,2.68,.34,w.woodD,{rot:d,lw:2.6,jit:.025}),c.box(_,-.5,b,.42,.24,.45,w.wood,{rot:d,lw:1.9})}for(let d=0;d<26;d++){let _=d/26*6.283,b=3.83*Math.cos(_),y=3.83*Math.sin(_);c.line([[b,-.18,y],[3.97*Math.cos(_+.016),-.06,3.97*Math.sin(_+.016)]],1.6),d%3===0&&c.ball(3.52*Math.cos(_),.027,3.52*Math.sin(_),.032,w.woodD,{seg:5,n:3,hull:!1})}for(let[d,_]of[[-3.62,-2.22],[4.12,-.72],[.18,-4.29]])c.lathe(d,-2.92,_,[[.48,0],[.44,.08],[.23,.18],[.18,1.24],[.6,1.33],[.62,1.48],[.04,1.49]],16,w.wood,{rings:[[5,2.4]]});let x=.48,p=1.1;c.lathe(x,0,p,[[.38,0],[.4,.05],[.3,.12],[.12,.16]],16,w.woodD,{rings:[[2,2.1]]}),c.tube([[x,.09,p],[x,.85,p],[x-.07,1.22,p],[x-.31,1.57,p]],.075,w.woodD,{seg:8}),c.lathe(x-.35,1.13,p,[[.59,0],[.4,.34],[.16,.46],[.11,.5]],18,w.roof,{rings:[[0,3],[2,1.5]]}),c.lathe(x-.35,1.13,p,[[.52,.015],[.03,.035]],18,w.lamp,{hull:!1,flip:!0,win:1}),c.ball(x-.35,1.13,p,.14,w.lamp,{seg:8,n:6,win:1,hull:!1}),c.line([[x-.68,1.433,p-.22],[x-.57,1.47,p-.2],[x-.48,1.49,p-.17]],1.8,{chalk:1}),c.box(-2.08,.014,.83,.72,.095,1.06,w.kraft,{rot:-.2,lw:1.9}),c.box(-2.08,.111,.83,.67,.021,.99,w.trim,{rot:-.2,lw:1.5,jit:.012});for(let d=0;d<5;d++)c.line([[-2.3,.145,.5+d*.12],[-2.06,.145,.51+d*.12],[-1.84,.145,.57+d*.12]],.85);c.lathe(-2.73,0,1.15,[[.15,0],[.18,.08],[.17,.26],[.065,.31],[.07,.39]],12,w.woodD,{rings:[[2,1.7]]}),c.lathe(-2.73,.39,1.15,[[.08,0],[.09,.07],[.02,.08]],12,w.mid)}else g(-1.75,-2.75,6,.5),g(1.7,-2.85,5,-.4),g(-.62,-3.15,3,.1),g(-2.75,-1.75,4,.9),g(2.72,-1.8,3,-.8),f(.5,.01,-2.15,.9,.62,.3,w.trim);if(c.lathe(2.55,0,2.1,[[.26,0],[.28,.42],[.24,.44]],12,w.trim,{rings:[[1,3],[2,2]]}),c.lathe(2.55,0,2.1,[[.22,.4],[.01,.4]],12,w.woodD,{hull:!1,flip:!0}),ot)c.tube([[2.8,.3,2.1],[2.99,.34,2.1],[3.06,.22,2.1],[2.84,.11,2.1]],.052,w.trim,{seg:6}),c.line([[2.39,.442,2.08],[2.5,.445,1.95],[2.67,.445,1.99]],1.2);else for(let x=0;x<5;x++){let p=1.1+x*.32,d=2.7+c.j(0,.4);c.box(Math.cos(p)*d-1.4,.01,Math.sin(p)*d*.9,.62,.02,.84,w.trim,{lw:1.8,rot:c.j(0,1.2),uvT:e.news})}for(let x of ot?[2.95]:[2.95,.1,3.7]){let p=Math.cos(x)*5.2,d=Math.sin(x)*5.2;c.lathe(p,-2.9,d,[[.12,0],[.12,1.3],[.62,1.35],[.64,1.5],[.02,1.52]],16,w.wood,{rings:[[2,2.6]]})}ot||(c.lathe(0,-.55,0,[[.55,0],[.6,.2],[.5,.5]],18,w.dark,{rings:[[2,3]]}),m(0,.5,-.06,w.lamp,18,{win:1}))}),ot?(this.sch=this.fig("scholar",-3.62,-1.43,-2.22,1.03,1.91),this.sho=this.fig("shouter",4.12,-1.43,-.72,-1.4,1.91),this.boss=this.fig("boss",.18,-1.43,-4.29,.12,1.91),this.pencil=this.kit(868,c=>{c.tube([[-.02,.045,-.15],[.015,-.028,.19]],.034,w.kraft,{seg:6}),c.tube([[.015,-.028,.19],[.023,-.046,.26]],[.034,.006],w.trim,{seg:6}),c.tube([[.023,-.046,.26],[.028,-.061,.306]],[.012,.003],w.ink,{seg:5}),c.tube([[-.021,.046,-.157],[-.027,.059,-.193]],.035,w.mid,{seg:6})},{dyn:!0,to:this.sch.hR,o:9})):(this.sch=this.fig("scholar",0,-1.35,-4.15,0,2),this.sho=this.fig("shouter",.1,0,2.75,Math.PI,1.75),this.boss=this.fig("boss",0,-1.55,.72,Math.PI,1.55)),this.says=(ot?[]:bi).map(([,c],m)=>{let h=this.kit(70+m,f=>{if(f.jit=.05,c){let x=[],p=1.15+f.R()*.25;for(let d=0;d<22;d++){let _=d/22*6.283,b=d%2?p*.62:p*(1+f.j(0,.16));x.push([Math.cos(_)*b*1.15,0,-Math.sin(_)*b*.85])}for(let d=0;d<x.length;d++)f.tri([0,0,0],x[d],x[(d+1)%x.length],w.dark,{win:1,n:[0,1,0]});f.loop(x,3.4),f.with({chalk:1},()=>{let d=p*.42;for(let _=0;_<3;_++)f.line([[-d+_*d*.8,.03,-d*.7+f.j(0,.1)],[-d+_*d*.8+.1,.03,d*.22]],9);for(let _=0;_<3;_++)f.line([[-d+_*d*.8+.1,.03,d*.62],[-d+_*d*.8+.16,.03,d*.72]],9)})}else{let g=1.9+f.R()*.5,x=1.15+f.R()*.3,p=[[-g/2,0,x/2],[g/2,0,x/2],[g/2,0,-x/2],[-g/2,0,-x/2]].map(d=>[f.j(d[0]),0,f.j(d[2])]);f.poly(p,w.trim,{lw:3.2,win:1});for(let d=0;d<5;d++){let _=-x*.34+d*x*.165;f.line([[-g*.4,.02,_],[0,.02,_+f.j(0,.02)],[g*(d===4?-.05:.4),.02,_]],2)}f.line([[g*.2,.02,x*.32],[g*.4,.02,x*.32]],1.4)}},{dyn:!0,o:14});return h.children.forEach(f=>{f.renderOrder+=m*.1}),h});let s=new ue(90);s.jit=.07;{let c=[];s.ball(0,0,0,.27,w.trim,{seg:7,n:5});for(let h=0;h<6;h++){let f=h*1.1,g=f+1.4;s.line([[Math.cos(f)*.24,.12,Math.sin(f)*.24],[.04,.28,.02],[Math.cos(g)*.25,.06,Math.sin(g)*.25]],1.8)}}this.balls=(ot?[]:pl).map(()=>this.put(s,{dyn:!0,o:9}));let[r,o]=xf(),a=new Bn(1,1,10,1);a.rotateX(-Math.PI/2);let u=this.glow={value:new Zt(0,0,0,0)};this.show={value:0},this.mark={value:0},this.dim={value:1},this.ainv={value:new ce};let l=(c,m)=>{let h={uHot:{value:new X(...w.HOT)},uMark:this.mark,uAinv:this.ainv,uText:{value:c},uText2:{value:r},uGlow:u,uA:{value:ot?0:m},uShow:this.show,uDim:this.dim,uBend:{value:0}},f=new zt(a,t.mat(ot?gf.replace("p.z+=vB*.5","p.y+=vB*.5"):gf,Zx,{side:ge,transparent:!ot,depthWrite:ot||m<.5},h));return f.frustumCulled=!1,f.renderOrder=30+m,f.u=h,this.scene.add(f),f};this.A=l(r,0),this.B=l(o,1),ot&&(this.folios=[0,1].map(c=>this.kit(900+c,m=>{m.box(0,-.063,0,.99,.025,.99,w.kraft,{lw:1.7,jit:.005}),m.box(.012,-.038,-.009,.97,.02,.98,w.trim,{lw:1.2,jit:.005,rot:.027});for(let h=0;h<4;h++)m.line([[-.45,-.025+h*.005,.495],[-.09,-.025+h*.005,.49],[.46,-.025+h*.005,.5]],.65)},{dyn:!0,o:13})),this.fold=this.kit(913,c=>{c.poly([[.49,.008,.49],[.34,.025,.49],[.49,.108,.34]],w.kraft,{lw:1.4,win:.5}),c.line([[.34,.025,.49],[.49,.108,.34]],1.3)},{dyn:!0,o:31}))}updateProduction(t,e,n,s){let r=((n-3)%8.2+8.2)%8.2/8.2,o=it(r,.16,.3)*(1-it(r,.36,.48)),a=it(r,.4,.65)*(1-it(r,.78,.98)),u=Math.sin(Math.PI*Rt(r,.25,.43)),l=it(r,.53,.67)*(1-it(r,.78,.94)),c=1-it(r,.17,.3)*(1-it(r,.82,1)),m=-2.43+.55*(.5+.5*Math.sin(n*2.5)),h=-.86+.06*Math.sin(n*2.8),f=.2*(1-c),g=(E,S,v,M)=>(E.root.updateMatrixWorld(!0),E.root.worldToLocal(new X(S,v,M)).toArray());this.sch.pose({L:g(this.sch,-2.78,.2,-2.03),R:g(this.sch,m-.529,.24+f,h-.256),elbow:.12,lean:.025*c,nod:.14*c-.11*o,turn:-.45*o,tilt:-.025+.018*Math.sin(n*1.7),ez:.025});let x=j(2.35,1.28,a),p=j(-.6,-1.92,a),d=.105+u*.31,_=Vt(1-it(r,.56,.68)+it(r,.81,.96)),b=it(r,.46,.65)*(1-it(r,.81,.96));this.sho.pose({L:g(this.sho,3.18-.3*o,.24+.42*o,-1.28-.45*o),R:g(this.sho,j(3.35,x+.62,_),j(.26,d+.16+.24*u,_),j(-.09,p+.04,_)),elbow:.09,lean:.025+.035*a,nod:-.09*o+.14*l,turn:-.36*o,tilt:.035*o,ez:.025}),this.boss.pose({L:g(this.boss,-.57,.25,-3.22),R:g(this.boss,j(.95,x-.18,b),j(.21,d+.17,b),j(-3.13,p-.62,b)),elbow:.11,lean:.04*b,nod:.15*l-.09*o,turn:j(-.54,.48,it(r,.23,.53))+.04*Math.sin(n*1.1),tilt:.025*Math.sin(n*.7)}),this.boss.root.visible=!0;let y=(E,S,v,M,L,R,A,I,T,D,O)=>{E.visible=!0,E.position.set(v,M,L),E.rotation.set(R,A,I),E.scale.set(T,1,D),E.u.uBend.value=O,S.position.copy(E.position),S.rotation.copy(E.rotation),S.scale.copy(E.scale),S.updateMatrixWorld(!0)};this.mark.value=0,this.show.value=1,this.dim.value=.88,this.glow.value.set(0,0,0,0),y(this.A,this.folios[0],-2.05,.115,-1.45,0,.05,.01,1.82,1.65,0),y(this.B,this.folios[1],x,d,p,-.06*u,j(.09,-.13,a),.44*u,1.5,1.48,.38*u),this.folios[1].position.y=.105,this.folios[1].rotation.x=this.folios[1].rotation.z=0,this.fold.position.copy(this.B.position),this.fold.rotation.copy(this.B.rotation),this.fold.scale.copy(this.B.scale),this.indoor([[.15,2.5,1.1,4.8],[0,5,-1.25,6.5],[-1.75,2.4,-1.2,3.1]],1),this.bg=1058346,tn(t,Yx[s](e),.32,n),t.near=.3,t.far=65,t.updateProjectionMatrix(),this.black=!1,this.scene.visible=!0,this.scene.updateMatrixWorld(!0)}update(t,e,n,s){if(ot&&this.storyVersion!==Dt.version){let[R,A]=xf(),I=this.A.u.uText.value,T=this.B.u.uText.value;this.A.u.uText.value=this.A.u.uText2.value=this.B.u.uText2.value=R,this.B.u.uText.value=A,I.dispose(),T.dispose(),this.storyVersion=Dt.version}if(ot){this.updateProduction(t,e,n,s);return}let r=e>=Oe.hush&&e<Oe.hmm,o=r?0:Math.floor(n*8),a=o/8,u=s==="wide";r&&(this.E.u.uFrame.value=0);let l=it(e,Oe.hush-.01,Oe.hush+.02),c=e>=Oe.dark,m=it(e,.72,.8);this.indoor(c?[]:[[0,5.5,0,j(7.6,5.4,m)],[0,1.4,0,2.2]]),this.bg=1058346;let h=-1;bi.forEach(([R],A)=>{e>=R&&(h=A)});let f=h<0||e>Oe.hush?-1:bi[h][1],g=Rt(e,.13,Oe.hush),x=R=>f===R?Rn(Rt(e,bi[h][0],bi[h][0]+.012),3):0,p=x(0),d=x(1),_=Math.sin(a*26)*.05*(.4+g);this.sch.pose({L:[-.5-.1*p,j(.75,1.25,p),.42],R:[j(.42,.5,p),j(.8,1.62,p)+_*p,j(.45,.35,p)],elbow:.2,hop:.1*p,lean:j(.05,.28,p),nod:j(.1,-.22,p),tilt:-.04+_*p,turn:.1}),this.sho.pose({L:[j(-.5,-.95,d),j(.6,1.35,d)+_,.2],R:[j(.5,.95,d),j(.6,1.35,d)-_,.2],elbow:.1,hop:.34*d*(1-l),lean:j(0,.22,d),nod:j(.05,-.3,d),tilt:_*d*1.5,fl:[-.26,.28*d*(1-l),.05],fr:[.26,.28*d*(1-l),-.05],sq:.08*d});let b=it(e,Oe.hmm+.02,.7);this.boss.pose({L:[j(-.46,-1.05,b),j(1.38,.92,b),j(.02,.25,b)],R:[j(.46,1.05,b),j(1.38,.92,b),j(.02,.25,b)],elbow:j(.34,.1,b),nod:j(.3,-.35,it(e,Oe.hmm-.005,Oe.hmm+.02)),sway:l?0:_*g,sq:.12*(1-l)*g,turn:l?0:.25*Math.sin(a*5)}),this.boss.root.visible=e<.775,this.says.forEach((R,A)=>{let[I,T]=bi[A],D=Rt(e,I,I+.014),O=Rt(e,Oe.hush,Oe.hush+.012),H=Rt(e,I+j(.17,.1,g),I+j(.21,.14,g)),F=Rn(D,2.4)*(1-O)*(1-H);if(R.visible=F>.01,!R.visible)return;let z=A/2|0,U=(z*7%5/4-.5)*(u?6:2),k=T?1.55+z%3*.55:-1.35-z%3*.55,q=u?U*1.15+(T?1.2:-1.2):U,et=j(.8,1.35,g)*(u?.95:.92);R.position.set(q,2.2+A*.07,T?k-.25:k+.25),R.rotation.set(0,(T?-.2:.15)+(z*3%5/4-.5)*.7+_*.8,0),R.scale.setScalar(F*et)}),this.balls.forEach((R,A)=>{let[I,T]=pl[A],D=Rt(e,I,I+.055),O=e>.985;R.visible=e>=I&&!O;let H=T?2.4:-3.6,F=T?-4.6-A%3*.7:4.7+A%3*.6,z=(A*5%7/6-.5)*(u?9:4.6),U=D;R.position.set(j(T?.8:-.7,z,U),j(1.6,-2.7,U*U)+Math.sin(U*Math.PI)*2.6,j(H,F,U)),R.rotation.set(U*9+A,U*6,A),R.scale.setScalar(1.15)});let y=it(e,0,.09),E=it(e,.665,.725),S=it(e,.735,Oe.merge),v=it(e,.66,.74),M=u?3.4:2.95;this.show.value=it(e,.6,.66),this.dim.value=c?0:1-it(e,.02,.08)*0-.55*it(e,.7,.76)*(1-m*0),this.mark.value=Rt(e,.825,.87)*.5,this.glow.value.set(0,0,j(.4,u?2.9:2.75,m),c?0:m);let L=(R,A)=>{let I=A<0?0:1;if(R.material.depthTest=e>.12,e<.12){let z=it(e,.06,.11);R.visible=A<0&&z<1,R.position.set(j(0,-1.3,y),j(2.4,.3,y),j(0,-2.2,y)),R.rotation.set(0,j(.1,1,y),0);let U=j(6,.9,y)*(1-z);R.scale.set(U,1,U);return}R.visible=e>.655;let T=A*(u?3.3:2.05),D=I?1.9:-2.1,O=A*(u?2.05:1.15)*(1-S),H=(I?.9:-.9)*(1-S)*(u?.25:1);R.position.set(j(T,O,E),j(.3,1.6+(I?.12:0),v),j(D,H,E)),R.rotation.set(0,A*j(-.8,-.16,E)*(1-S),0);let F=M*j(.35,j(.82,1.12,S),v);R.scale.set(F,1,F),R.u.uBend.value=.5*(1-v)};L(this.A,-1),L(this.B,1),this.A.updateMatrixWorld(),this.ainv.value.copy(this.A.matrixWorld).invert(),tn(t,qx[s](e),l*(1-m)?0:1,n),t.near=.3,t.far=60,t.updateProjectionMatrix(),this.scene.updateMatrixWorld(!0),this.black=c,this.scene.visible=!c}};var _f={wide:de([[.15,0,4.65,0,14.4,-5,-13,46,0],[.19,0,4.8,0,13.85,-6,-14,46,-1.1],[.235,-.48,5.15,.45,11.45,-4,-10,45,-.6],[.285,-.12,4.32,.62,11.1,-5,3,45,0],[.327,.38,3.85,.55,11.55,-4,8,46,.5],[.36,0,4.5,0,14,-6,5,46,0],[.51,0,4.6,0,13.1,-6,4,46,0],[.9,0,3.7,0,11.2,0,0,46,0]]),tall:de([[.15,0,5.3,0,17.1,-4,-8,46,0],[.19,0,5.3,0,16.5,-5,-10,46,-.8],[.235,-.2,5.38,.28,14.7,-4,-8,46,-.4],[.285,-.12,4.62,.55,14.1,-4,1,46,0],[.327,.15,4.55,.38,15.7,-5,6,46,.4],[.36,0,4.85,0,18.4,-6,4,46,0],[.51,0,5.1,0,15.8,-5,3,46,0],[.9,0,3.8,0,12.8,0,0,46,0]])};function xu(i,t,e,n,s,r,o=!0,a=!0){let u=.11*r,l=(a?.105:.084)*r,c=f=>[f[0],f[2],f[1]],m=n*.73;return i.kit(e,f=>{f.jit=.012*r,f.lathe(0,0,0,[[m,-u],[n*.93,-u],[n*.97,-u*.65],[n*.97,u*.64],[n*.93,u],[m,u],[m,-u]],32,o?a?w.tin:w.wallR:w.wallR,{m:c,flip:!0,rings:a?[[1,2.5],[3,2.5],[5,1.7]]:[[3,2],[5,1.3]]});let g=(p,d)=>[Math.cos(p)*d,Math.sin(p)*d];for(let p=0;p<s;p++){let d=p*2*Math.PI/s,_=2*Math.PI/s,b=[g(d-_*.33,n*.95),g(d-_*.22,n+l),g(d+_*.22,n+l),g(d+_*.33,n*.95)];if(f.prism(b,-u*.78,u*.82,a?p%4===0?w.paper:w.tin:w.wallR,{side:w.mid,lw:a?1.42:1.12,jit:.004*r}),a&&p%4===0){let y=d+_*.37;vf(f,n*.8,n*.94,y,u+.018*r,1.1*r)}}let x=o?5:a?4:3;for(let p=0;p<x;p++){let d=p*2*Math.PI/x,_=n*.81;f.tube([[Math.cos(d)*n*.18,Math.sin(d)*n*.18,0],[Math.cos(d)*n*.54,Math.sin(d)*n*.54,.02*r],[Math.cos(d)*_,Math.sin(d)*_,0]],.083*r,o?w.wall2:w.mid,{seg:8}),a&&o&&p%2===0&&vf(f,n*.25,_,d+.055,u*.84,1.15*r)}f.lathe(0,0,0,[[.001,-u*1.15],[n*.24,-u*1.15],[n*.27,u*.98],[n*.19,u*1.55],[.001,u*1.55]],18,w.mid,{m:c,flip:!0,rings:[[1,2],[3,2.2]]}),f.lathe(0,0,0,[[.001,u*1.55],[n*.1,u*1.55],[n*.1,u*2],[.001,u*2]],6,w.paper,{m:c,flip:!0,rings:[[2,2]]}),f.line([[-n*.045,-n*.03,u*2.09],[n*.045,n*.03,u*2.09]],2.5*r)},{dyn:!0,to:t,o:4})}function vf(i,t,e,n,s,r){i.line([[Math.cos(n)*t,Math.sin(n)*t,s],[Math.cos(n+.045)*(t+e)*.5,Math.sin(n+.045)*(t+e)*.5,s],[Math.cos(n+.025)*e,Math.sin(n+.025)*e,s]],r)}function vu(i,t,e,n,s,r,o=!1){let a=c=>[c[1],c[2],c[0]],u=n*.5;return i.kit(e,c=>{c.jit=.009*r,c.lathe(0,0,0,[[.001,-u-.15*r],[s*.35,-u-.15*r],[s*.35,-u],[s*.94,-u],[s,-u+.07*r],[s,u-.07*r],[s*.94,u],[s*.35,u],[s*.35,u+.15*r],[.001,u+.15*r]],22,o?w.roofD:w.tin,{m:a,rings:[[2,2],[3,1.8],[5,1.8],[6,2],[8,1.5]],colAt:m=>m<3||m>6?w.wallR:o?w.tinIn:w.tin});for(let m=0;m<7;m++){let h=m*2*Math.PI/7,f=s*1.015;c.line([[-u+.15*r,Math.cos(h)*f,Math.sin(h)*f],[-u*.1,Math.cos(h+.045)*f,Math.sin(h+.045)*f],[u-.15*r,Math.cos(h)*f,Math.sin(h)*f]],o?1.2:1.5,{chalk:o?.32:0})}},{dyn:!0,to:t,o:7})}function yf(i,t){let e="varying vec2 vUv2;",n="  vec3 c = nightTint(base);";if(!i.fragmentShader.includes(e)||!i.fragmentShader.includes(n))throw Error("Press ink shader interface changed");i.uniforms.uPressInkReveal=t,i.fragmentShader=i.fragmentShader.replace(e,e+`
uniform float uPressInkReveal;`),i.fragmentShader=i.fragmentShader.replace(n,`  if(vUv2.x>-.5){ float paperRow=clamp((vUv2.y-.544)/.453,0.,1.); float edge=(nz(vL.xy*5.)-.5)*.023; dc*=smoothstep(paperRow-.035+edge,paperRow+.035+edge,uPressInkReveal); }
${n}`),i.needsUpdate=!0}function Mf(i){let t=[];return i.traverse(e=>{if(!e.isMesh)return;let n=e.geometry;if(n.getAttribute("iA"))for(let s of["iA","iB"]){let r=n.getAttribute(s);r.setUsage(Ja),t.push({a:r,base:r.array.slice(),geo:n,line:!0})}else if(n.getAttribute("position")){let s=n.getAttribute("position");s.setUsage(Ja),t.push({a:s,base:s.array.slice(),geo:n,line:!1})}}),i.userData.pressPaperBuffers=t,i}function Sf(i,t,e,n,s,r){let o=i.userData.pressPaperBuffers;if(!o)return;let a=Vt(n),u=it(a,.01,.24),l=(.12+.47*Math.sin(Math.PI*a))*(1-.56*it(a,.8,1)),c=it(a,.1,.94),m=a>.79?Math.sin((a-.79)*22)*Math.exp(-(a-.79)*14)*.09:0,h=Math.sin(s*3.7+r*.55)*.012;for(let{a:f,base:g,geo:x,line:p}of o){for(let d=0;d<g.length;d+=3){let _=g[d],b=g[d+1],y=g[d+2],E=Vt(.5-b/e),S=Vt(_/(t*.5),-1,1),v=E*E*E,M=Math.sin(Math.PI*E)*l*u,L=v*(.2+.14*S*S+.035*S)*u;f.array[d]=_*(1-.008*u*Math.sin(Math.PI*E))+h*E*E*(.6+.4*S),f.array[d+1]=b+(.11+l*.19+.068*S*S-.025*S)*v*u-.06*c*E,f.array[d+2]=y+M+L+(m+h)*v}f.needsUpdate=!0,p||x.computeVertexNormals()}}function _u(i,t){let e=[0,.008,.017][t],n=Vt((i-(.194+e))/(.153-e));return n<.18?.15*it(n,0,.18):n<.82?j(.15,.88,it(n,.18,.82)):j(.88,1,it(n,.82,1))}var ne={slam:.075,same:.4,stop:.475,spit:.505,again:.66,done:.76},$x=108,wi={gap:1.42,hold:.46,lift:.22,ring:1.55},Wn={at:null,black:null,pe:0,step(i,t,e,n){i===5?(this.black??=n,this.at===null&&(this.at=this.keep?-99:Math.max(n+.42,this.black+wi.gap))):(this.at=null,this.black=i===4&&t>=Oe.dark?this.black??n:null),this.keep=i>5;let s=this.at===null?-9:n-this.at;return this.dt=s,this.pe=i===5?Math.min(e,s<0?0:ne.slam+Math.max(0,s-.8)*.34):e},set(i,t){this.at=t===null?null:i-t,this.dt=t??-9}},Kx={tall:{W:3.6,H:13,bed:5.4,pw:2.2,ph:3.1,dy:[2.1,0,-1.2],dz:[-.9,0,-.9],plate:[4.2,6.4],fly:.86,cam:de([[0,0,3,.9,3.35,0,0,46,-3],[ne.slam,0,3,.9,3.35,0,0,46,-3],[.115,0,2.95,.8,4.3,0,2,46,-4],[.205,0,5.5,0,16.2,-7,-9,46,4],[.36,0,5.4,0,15.6,-6,7,46,-3],[.435,-1.8,4.2,0,15.8,0,-3,46,-5],[ne.spit,-.3,4.4,0,13.6,0,4,46,-3],[.61,0,5.2,0,15.6,-5,5,46,3],[.75,0,5.2,0,15.2,-5,-5,46,-2],[.86,0,3.7,0,12.6,0,0,46,0],[.93,0,3.6,0,11.6,0,0,46,0],[1,0,3.72,1.4,1.2,0,0,46,0]])},wide:{W:5.6,H:10.6,bed:5,pw:2.6,ph:3.4,dy:[.8,0,-.6],dz:[-.9,0,-.9],plate:[6.4,4.6],fly:.9,cam:de([[0,0,3.55,.9,1.95,0,0,46,-3],[ne.slam,0,3.55,.9,1.95,0,0,46,-3],[.115,0,3.4,.8,2.8,0,2,46,-4],[.205,0,4.7,0,13.2,-8,-13,46,4],[.36,0,4.6,0,12.8,-7,11,46,-3],[.435,-2.8,3.8,0,9.6,0,-4,46,-4],[ne.spit,-.6,3.9,0,10.4,0,6,46,-3],[.61,0,4.6,0,12.8,-6,9,46,3],[.75,0,4.6,0,12.6,-6,-9,46,-2],[.86,0,3.4,0,11,0,0,46,0],[.93,0,3.4,0,10.4,0,0,46,0],[1,0,3.4,1.4,1.2,0,0,46,0]])}};function bf(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d"),n=Ie(77);e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.fillStyle=e.strokeStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.lineCap="round";let s=(l,c,m,h,f)=>{e.lineWidth=f,e.beginPath();for(let g=0;g<=8;g++){let x=g/8;e.lineTo(l+(m-l)*x+(n()-.5)*3,c+(h-c)*x+(n()-.5)*3)}e.stroke()},r=(l,c,m)=>{e.lineWidth=m*.055;let h=f=>{e.beginPath(),f.forEach(([g,x])=>e.lineTo(l+g*m,c-x*m)),e.stroke()};h([[-.16,-.2],[-.16,.4],[-.08,.52],[.08,.52],[.16,.4],[.16,-.2]]),h([[-.16,.02],[-.34,.04],[-.36,.26]]),h([[.16,.12],[.32,.14],[.33,.34]]),h([[-.26,-.2],[.26,-.2],[.18,-.5],[-.18,-.5],[-.26,-.2]])},o=(l,c)=>{e.save(),e.translate(l*341,0),c(341,470),e.restore()};if(ot){let l=["penguin","toutiao","baijiahao"],c=["\u4F01\u9E45\u53F7","\u4ECA\u65E5\u5934\u6761","\u767E\u5BB6\u53F7"];l.forEach((m,h)=>o(h,f=>{let x=(Dt.drafts.find(p=>p.platform===m)||(Dt.article?.platform===m?Dt.article:null))?.title||"\u6392\u7248\u4E2D";e.font="26px "+Ne(),e.fillText(c[h],f/2,34,f-36),s(22,57,f-22,57,4),ts(x,8,4).forEach((p,d)=>{e.font="52px "+Ne(),e.fillText(p,f/2,102+d*60,f-36)});for(let p=0;p<6;p++)s(26,338+p*19,p===5?176:f-26,338+p*19,4)})),e.fillRect(8,520,420,210),e.globalCompositeOperation="destination-out",e.lineWidth=9,e.strokeRect(28,540,380,170),e.font="100px "+Ne(),e.fillText("\u6821\u6837",218,632,338),e.globalCompositeOperation="source-over",e.save(),e.translate(740,0),e.scale(-1,1),e.font="105px "+Ne(),e.fillText("\u62A5\u9986",0,645,440),e.fillText("\u6392\u5370",0,780,440),e.restore()}else{o(0,l=>{e.font="92px Bao",e.fillText("\u53EA\u5F00\u4E86",l/2,84,l-40),e.fillText("\u4E00\u6735",l/2,180),s(24,244,l-24,244,7);for(let c=0;c<7;c++)s(26,280+c*26,c%4===3?190:l-26,280+c*26,7)}),o(1,l=>{e.lineWidth=8,e.strokeRect(24,24,l-48,262),r(l/2,186,230),e.font="58px Bao",e.fillText("\u6D47\u6C34\u7684\u4EBA",l/2,334,l-50);for(let c=0;c<3;c++)s(26,384+c*26,c===2?170:l-26,384+c*26,7)}),o(2,l=>{e.font="50px Bao",e.fillText("\u4E3A\u4EC0\u4E48\u662F\u591C\u91CC",l/2,50,l-44),s(24,88,l-24,88,6);for(let c=0;c<2;c++)for(let m=0;m<13;m++)c&&m>2&&m<8||s(26+c*152,118+m*26,26+c*152+(m%5===4?80:134),118+m*26,7);e.lineWidth=6,e.strokeRect(184,186,128,122),r(248,252,104)}),e.fillRect(8,520,420,210),e.globalCompositeOperation="destination-out",e.lineWidth=9,e.strokeRect(28,540,380,170),e.font="150px Bao",e.fillText("\u4E00\u6837",218,632,340);for(let l=0;l<90;l++)e.beginPath(),e.arc(8+n()*420,520+n()*210,1+n()*3.4,0,7),e.fill();e.globalCompositeOperation="source-over",e.save(),e.translate(740,0),e.scale(-1,1),e.font="150px Bao",e.fillText("\u53EA\u5F00\u4E86",0,610,470),e.fillText("\u4E00\u6735",0,780),e.restore()}let a=new Qe(t);a.colorSpace=De,a.generateMipmaps=!0,a.minFilter=Ue,a.anisotropy=4;let u=(l,c,m,h)=>[l/1024,1-h/1024,m/1024,1-c/1024];return{t:a,same:u(6,518,430,732),type:u(490,520,990,870),uv:[0,1,2].map(l=>[(l*341+3)/1024,1-467/1024,(l*341+338)/1024,1-3/1024])}}var gl=class extends Pn{constructor(t){super(t),this.pg=bf(),this.cache={};let e=t.figMats(0,0)(),n={...e.u,uDecal:{value:this.pg.t}},s={defines:{DYN:1}},r={defines:{DYN:1,CLIP:1}};this.PC=[0,1,2].map(()=>{let o={value:99},a={...n,uClipY:o},u={value:0},l=t.fill({...r,side:ge},a);return ot&&yf(l,u),{clip:o,ink:u,fill:l,hull:e.solid[1],line:t.line(r,a)}}),this.PM={fill:t.fill({...s,side:ge},n),hull:e.solid[1],line:e.line}}build(t){if(this.cache[t])return this.cache[t];let e=Kx[t],{W:n,H:s,bed:r,pw:o,ph:a}=e,u=new Yt,l={L:e,G:u,m:[]},c=t==="wide",m=[1,0,0],h=[0,1,0],f=this.E.decal.box,g=2.6,{dy:x,dz:p}=e,d=Math.sqrt(n/2.6),_=(b,y,E,S,v,M,L,R=5)=>{for(let A=0;A<L;A++){let I=S+(v-S)*(A+.5)/L,T=(E-y)*(.55+.45*Math.abs(Math.sin(A*1.7+y)));b.line([[E,I+T*.5,M],[E-T*.5,I+T*.22,M],[E-T,I,M]],R*(.8+.4*b.R()))}};this.kit(81,b=>{b.quad([-40,0,7],[40,0,7],[40,0,-7],[-40,0,-7],w.stone),b.quad([-40,-.5,7],[40,-.5,7],[40,0,7],[-40,0,7],w.dark),b.line([[-40,0,7],[-9,.03,7],[9,-.02,7],[40,0,7]],3.6),b.quad([-44,-1,-6],[44,-1,-6],[44,30,-6],[-44,30,-6],w.dark,{win:1});for(let y=0;y<8;y++)b.tube([[-40,2+y*2.7,-5.4],[40,2.3+y*2.7,-5.4]],.2+y%3*.12,y%2?w.far2:w.sky)},{to:u});for(let b=0;b<3;b++){let y=new Yt,E={g:y,x:(b-1)*n},S=n*.15,v=-.6+g/2;if(y.position.set(E.x,x[b],p[b]),u.add(y),this.kit(82+b,M=>{M.jit=.02;let L=-Math.max(0,x[b])-.01;M.box(0,L,-.9,n*.86,s*.84-L,g*.6,w.dark,{lw:2.4,cols:{f:w.dark}});for(let T of[-1,1]){let D=T*(n/2-S/2-.05);M.box(D,L,-.6,S,s*.9-L,g,w.paper,{lw:5,cols:{r:w.mid,l:w.mid}});for(let O of T<0?[.06,.34,.6]:[.18,.46,.7])_(M,D-S*.42,D+S*.47,s*O,s*(O+.14),v+.02,5,8);for(let O=0;O<6;O++)M.ball(D-S*.2,1+O*s*.145,v+.04,.085*d,w.mid,{seg:7,n:4})}M.box(0,r-.62,-.45,n*.84,.74,g*1.16,w.wall2,{lw:5,cols:{r:w.mid,l:w.mid}}),_(M,n*.24,n*.41,r-.58,r+.02,-.45+g*.58+.02,4,5),M.panel([0,r-.78,v-.1],m,h,n*.68,.36,w.ink,{lw:3,win:1}),M.panel([-n*.06,r-.25,-.45+g*.58],m,h,c?1.9:1.45,c?.82:.66,w.ink,{lw:3,off:.03}),M.panel([-n*.06,r-.25,-.4+g*.58],m,h,c?1.7:1.3,c?.7:.56,w.paper,{lw:2,win:1,uv:f["pf"+[1,0,2][b]],off:.04}),M.box(0,s*.79,-.6,n*.98,s*.15,g*1.1,w.paper,{lw:5,cols:{r:w.mid,l:w.mid}});let R=-.6+g*.55+.02;_(M,n*.22,n*.47,s*.8,s*.92,R,7,6);for(let T=0;T<6;T++)M.ball(-n*.43+T*n*.1,s*.805,R,.07*d,w.mid,{seg:6,n:4});M.box(0,s*.94,-.6,n*.6,s*.09,g*.8,w.wall2,{lw:5}),_(M,n*.12,n*.29,s*.95,s*1.02,-.6+g*.4+.02,5,5);let A=-n*.22,I=s*.865;M.lathe(A,I,R,[[.02,0],[.44*d,0],[.44*d,.14],[.02,.14]],16,w.tin,{win:1,flip:!0,m:T=>[T[0],T[2],T[1]],rings:[[1,4],[2,3]]});for(let T=0;T<7;T++){let D=-.6+T*.73;M.line([[A+Math.cos(D)*.33*d,I+Math.sin(D)*.33*d,R+.17],[A+Math.cos(D)*.4*d,I+Math.sin(D)*.4*d,R+.17]],3)}if(M.tube([[n*.36,s*.8,.85],[n*.36,s*.7,1.05],[n*.3,s*.64,1.05],[n*.3,r+.1,.95]],.13*d,w.wallR),ot){let T=o*.53,D=r-1.03;M.box(0,D-.18,.77,o*1.25,.23*d,.56*d,w.roofD,{lw:3,cols:{r:w.mid,l:w.mid}});for(let O of[-1,1]){M.box(O*T,D-.18,.96,.25*d,.49*d,.64*d,w.tin,{lw:2.5,cols:{r:w.mid,l:w.mid}});for(let H of[-1,1])M.ball(O*T,D+H*.13*d,1.31,.057*d,w.mid,{seg:7,n:3});M.tube([[O*(o*.52),D-.22,.99],[O*(o*.55),D-.57,1.1],[O*(o*.55),D-1.37,1.35]],.055*d,w.wallR,{seg:7})}M.box(0,r+.25,-.14,n*.51,.14*d,.62*d,w.roofD,{lw:2.3}),M.line([[-n*.22,r+.4,.17],[0,r+.42,.18],[n*.22,r+.4,.17]],2.1);for(let O=0;O<5;O++)M.line([[-n*.2+O*n*.09,r+.4,.19],[-n*.175+O*n*.09,r+.48,.12]],1.7)}},{to:y,dyn:!0,o:1}),E.head=this.kit(86+b,M=>{M.jit=.02;let L=n*.66,R=g*.5;M.box(0,0,0,L,1.7,g*.98,w.wall2,{lw:5.5,cols:{r:w.mid,l:w.mid}}),M.box(0,-.22,0,L+.16,.28,g*1.04,w.ink,{lw:3}),_(M,L*.06,L*.48,.1,1.5,R,8,7),M.box(0,1.7,0,n*.46,.5,g*.6,w.mid,{lw:4});for(let A of[-1,1])M.tube([[A*n*.17,2.1,0],[A*n*.17,s*.5,0]],.2*d,w.tin,{seg:9})},{dyn:!0,to:y,o:2}),E.head.position.set(0,r,-.45),E.needle=this.kit(90+b,M=>{M.line([[0,0,0],[.02,.3*d,0]],6)},{dyn:!0,to:y,o:6}),E.needle.position.set(-n*.22,s*.865,-.6+g*.55+.22),ot){let M=b===1,L=b===2?1:-1,R=n*(M?.205:.188),A=R*10/16,I=L*n*.105,T=s*.665;E.wheel=xu(this,y,930+b,R,16,d,!0,M),E.wheel.position.set(I,T,1.05),E.pinion=xu(this,y,940+b,A,10,d,!1,M);let D=R+A;E.pinion.position.set(I+L*D*.72,T-D*Math.sqrt(1-.72*.72),1.055),E.gearR=R,E.gearSign=L,E.rod=this.kit(945+b,O=>{O.tube([[0,-.5,0],[.018,0,0],[0,.5,0]],(M?.058:.043)*d,M?w.wallR:w.mid,{seg:8});for(let H of[-.5,.5])O.ball(0,H,0,(M?.105:.075)*d,M?w.tin:w.wallR,{seg:8,n:4})},{to:y,dyn:!0,o:5}),E.rollers=[vu(this,y,960+b*2,o*1.08,.16*d,d,!0),vu(this,y,961+b*2,o*1.09,.118*d,d,!1)],E.rollers[0].position.set(0,r-.96,.94),E.rollers[1].position.set(0,r-1.24,.84)}else E.wheel=this.kit(93+b,M=>{let L=n*.24;M.lathe(0,0,0,[[L*.8,-.16],[L,-.16],[L,.16],[L*.8,.16],[L*.8,-.16]],24,w.paper,{flip:!0,m:R=>[R[0],R[2],R[1]]}),M.lathe(0,0,0,[[.02,.24],[L*.24,.24],[L*.24,-.2]],10,w.mid,{m:R=>[R[0],R[2],R[1]],flip:!0});for(let R=0;R<5;R++){let A=R/5*6.283;M.tube([[Math.cos(A)*L*.15,Math.sin(A)*L*.15,0],[Math.cos(A)*L*.86,Math.sin(A)*L*.86,0]],.11*d,w.tin)}},{dyn:!0,to:y,o:3}),E.wheel.position.set((b===1?-1:1)*n*.1,s*.665,1.05);E.page=[0,1,2].map(M=>{let L=this.page(M,o,a,!1,this.PC[b]);return y.add(L),L}),this.PC[b].clip.value=x[b]+r-.96,l.m.push(E)}return l.plate=this.kit(98,b=>{let[y,E]=e.plate;b.jit=.01,b.box(0,0,0,y,E,.5,w.mid,{lw:6}),b.box(0,-.16,.02,y+.1,.2,.62,w.paper,{lw:6});let S=.27,v=c?1.05:2.25,M=c?1.12:1.02,L=c?.64:.4,R=c?.36:.86;b.panel([c?-.03:0,v+(c?0:.08),S],m,h,M,M*(c?.7:.98),w.mid,{lw:0,uv:this.pg.type});for(let A of[-1,1])for(let I of[-1,1])b.lathe(A*L,v+I*R,S,[[.001,.06],[.062,.06],[.062,0]],6,w.paper,{flip:!0,m:T=>[T[0],T[2],T[1]],rings:[[1,5]]}),b.line([[A*L-.035,v+I*R-.015,S+.075],[A*L+.035,v+I*R+.02,S+.075]],6);for(let A=0;A<16;A++){let I=.1+.3*b.R(),T=v-R*1.35+A*(c?.032:.052),D=c?.86:.56;b.line([[D,T+I*.5,S+.01],[D-I*.5,T+I*.22,S+.01],[D-I,T,S+.01]],9)}for(let A=0;A<9;A++){let I=.08+.2*b.R(),T=v+R*.62+A*(c?.032:.055),D=c?-.86:-.56;b.line([[D,T-I*.5,S+.01],[D+I*.5,T-I*.22,S+.01],[D+I,T,S+.01]],9)}},{dyn:!0,to:this.scene,o:20,M:this.PM}),l.fly=this.page(0,o,a,!0),u.add(l.fly),l.eq=this.kit(95,b=>{b.lathe(0,0,0,[[.001,0],[.62,0],[.62,.1],[.001,.1]],18,w.paper,{win:1,flip:!0,m:y=>[y[0],y[2],y[1]],rings:[[1,4],[2,2.4]]}),b.line([[-.28,.14,.16],[.28,.16,.16]],9),b.line([[-.27,-.13,.16],[.29,-.11,.16]],9)},{dyn:!0,to:u,o:16}),l.fA=this.fig("runner",-n*.52,0,3.4,.3,c?1.1:.92,u),l.fB=this.fig("shouter",n*.54,0,3.6,-.4,c?1.1:.92,u),l.pile=[0,1,2].map(b=>{let y=this.kit(100+b,E=>{E.jit=.03;for(let S=0;S<6;S++)E.box(E.j(0,.04),S*.1,E.j(0,.04),o*.8,.1,.9,ot?w.paper:w.trim,{lw:1.8,uvT:ot?void 0:f.news})},{dyn:!0,to:u,o:4});return y.position.set((b-1)*n+(c?2.4:1.5),0,2.1),y}),this.scene.add(u),this.cache[t]=l}page(t,e,n,s,r){let o=new Yt,a=new ue(120+t),u=this.pg.uv[t],l=ot&&!s?19:s?7:5;a.jit=0;let c=f=>{let g=f/l;return[n*(.5-g),s?Math.sin(g*5.2)*.17:-Math.pow(1-g,3)*.22+g*g*.16]};for(let f=0;f<l;f++){let[g,x]=c(f),[p,d]=c(f+1),_=u[3]+(u[1]-u[3])*f/l,b=u[3]+(u[1]-u[3])*(f+1)/l;a.quad([-e/2,p,d],[e/2,p,d],[e/2,g,x],[-e/2,g,x],w.paper,{win:1,uv:[u[0],b,u[2],_]})}if(!ot){let[f,g,x]=[[.24,.115,.075],[.035,.345,.055],[.225,.03,.036]][t],p=c(l*(.5-g))[1]+.03,d=[];for(let _=0;_<10;_++){let b=_/10*6.283,y=x*(_%2?.62:1.1)*e;d.push([f*e+Math.cos(b)*y,g*n+Math.sin(b)*y,p+.02])}for(let _=0;_<10;_++)a.tri([f*e,g*n,p+.02],d[_],d[(_+1)%10],w.HOT,{win:1,n:[0,0,1]});a.loop(d,1.8)}let m=[],h=[];for(let f=0;f<=l;f++){let[g,x]=c(f);m.push([-e/2,g,x+.01]),h.push([e/2,g,x+.01])}if(a.line(m,2.8),a.line(h,2.8),a.line([m[0],h[0]],2.8),a.line([m[l],h[l]],2.8),s){let f=Math.cos(.21),g=Math.sin(.21),x=e*.78;a.panel([-.04*e,-.17*n,.3],[f,g,0],[-g,f,0],x,x*.5,w.paper,{win:1,lw:.01,uv:this.pg.same})}return this.put(a,{to:o,o:s?14:6,M:s?this.PM:r}),ot&&!s?Mf(o):o}update(t,e,n,s,r){if(ot&&this.storyVersion!==Dt.version){let T=bf();this.pg.t.image=T.t.image,this.pg.t.needsUpdate=!0,T.t.dispose(),this.storyVersion=Dt.version}let o=this.build(s),a=o.L,{W:u,H:l,bed:c,pw:m,ph:h,dy:f}=a,g=s==="wide";this.on!==o&&(this.on&&(this.on.G.visible=!1),o.G.visible=!0,this.on=o);let x=r?9:Wn.dt,p=Math.floor(n*8),d=p/8;this.bg=1058346;for(let T in this.cache)this.cache[T].plate.visible=this.cache[T]===o&&x>-.17&&x<wi.hold+wi.lift;o.G.visible=x>=0,x<0&&(this.flashed=!1);let _=x>=0&&x<.5&&(!this.flashed||x<.045);x>=0&&(this.flashed=!0),this.E.u.uFlash.value=_?1:0;{let T=it(x,wi.hold,wi.hold+wi.lift),D=Math.pow(Vt(-x/.17),.62),[,O]=a.plate;o.plate.position.set(0,(g?2.5:.75)+D*O*(g?.55:.75)+T*O*1.05,1.5),o.plate.rotation.z=-.02+.03*D}this.indoor(ot?[[0,c+1,7,25],[-u*.72,c+.35,5,14],[u*.8,c+.35,5,14]]:[[0,c,7,40]],ot?.24:.14);let b=n*$x/60,y=it(e,.15,.19),E=2+(g?0:.5),S=0;if(x>=0&&x<.7)for(let T=0;T<3;T++){let D=x-T*.135;D>=0&&(S=Math.max(S,[1,.62,.34][T]*Math.exp(-D*17)))}let v=S;o.m.forEach((T,D)=>{let O=((b-D)%4+4)%4,H=!ot&&D===1?it(e,ne.stop-.01,ne.stop)*(1-it(e,ne.again-.02,ne.again)):0,F=O<3.72?Jx(O):1-Math.pow((O-3.72)/.28,2.4),z=j(F*y,1,H);T.head.position.y=c+.14+z*E,O<.18&&!H&&y>.5&&(S=Math.max(S,(ot?.045:.16)*(1-O/.18)));let U=!ot&&D===1?it(e,ne.stop,ne.stop+.01)*(1-it(e,ne.spit+.03,ne.spit+.05)):0;if(T.needle.rotation.z=-1.1+1.9*Math.exp(-O*1.6)*y-(H?1+.1*Math.sin(n*50):0),T.head.position.x=U*Math.sin(n*60)*.05,T.wheel.rotation.z=(D===1?-1:1)*(H?.3*Math.sin(n*40):b*.52)*1,ot){let ft=T.gearSign*(b-D)*Math.PI/2-Math.PI/2,W=Math.atan2(T.pinion.position.y-T.wheel.position.y,T.pinion.position.x-T.wheel.position.x),ct=-ft*16/10+2.6*W+Math.PI+Math.PI/10;T.wheel.rotation.z=ft,T.pinion.rotation.z=ct;let rt=T.wheel.position,ht=T.gearR*.49,mt=rt.x+Math.cos(ft)*ht,Lt=rt.y+Math.sin(ft)*ht,pe=T.gearSign*u*.12,Pt=c+.14+.56,Qt=Math.hypot(pe-rt.x,rt.y-ht-Pt),ae=pe-mt,qt=Lt-Math.sqrt(Math.max(.001,Qt*Qt-ae*ae));T.head.position.y=Math.max(c+.12,qt-.56);let Fe=T.head.position.y+.56,se=Fe-Lt;T.rod.position.set((mt+pe)*.5,(Lt+Fe)*.5,1.17),T.rod.rotation.set(0,0,Math.atan2(-ae,se)),T.rod.scale.set(1,Math.max(.1,Math.hypot(ae,se)),1),T.needle.rotation.z=-1.14+1.38*(1-Vt((T.head.position.y-c-.14)/(2*ht)))*y}let k=(ft,W)=>{let rt=Vt((e-ft)/(W-ft))*5,ht=Math.floor(rt);return(ht+it(rt-ht,0,.45))/5},q=c-1.02-h/2,et=(ft,W,ct)=>{T.page.forEach((rt,ht)=>{ht===ft&&(rt.visible=W>.01,rt.position.set(0,q+(1-W)*h+0,j(.4,.86,W)),rt.rotation.set(-.05-.03*Math.sin(d*5+D),0,.02*Math.sin(d*4+D*2)))})};if(T.page.forEach(ft=>ft.visible=!1),ot){let ft=_u(e,D),W=T.page[D];W.visible=ft>.002,W.position.set(0,q+(1-ft)*h,j(.63,.93,ft)),W.rotation.set(-.055-.045*it(ft,.12,.7),0,.016*Math.sin(Math.PI*ft)*(D===1?-1:1)),T.rollers[0].rotation.x=ft*h/(.16*Math.sqrt(u/2.6)),T.rollers[1].rotation.x=-ft*h/(.118*Math.sqrt(u/2.6)),this.PC[D].ink.value=Vt(ft*1.12+.025),W.visible&&Sf(W,m,h,ft,n,D)}else D!==1?et(D===0?0:2,k(.19,.37)):e<ne.spit+.012?et(0,1*(1-it(e,ne.stop+.006,ne.spit))):et(1,k(ne.again+.005,ne.done))});let M=Rn(Rt(e,ne.same,ne.same+.022),2.6)*(1-it(e,ne.stop+.01,ne.stop+.025));o.eq.visible=!ot&&M>.01,o.eq.position.set(-u/2,c-2.4+f[0]/2,1.5),o.eq.scale.setScalar(M*(g?1.35:1.15)),o.eq.rotation.z=.05*Math.sin(d*6);let L=Math.abs(Math.sin(b*Math.PI/2)),R=e>ne.stop&&e<ne.again;if(o.fA.pose({L:[-.5,1+.5*L,.2],R:[.5,1+.5*L,.2],hop:.1*L,nod:-.35,turn:R?.5:-.1,tilt:.05*Math.sin(d*6)}),o.fB.pose(R?{L:[-.36,1.36,.1],R:[.36,1.36,.1],elbow:.3,nod:-.1,sq:.12,turn:-.4}:{L:[-.5,.7,.3],R:[.55,1.5+.1*L,.2],hop:.08*L,nod:-.3,turn:-.3}),ot){let T=_u(e,1),D=.06*Math.sin(b*.9);o.fA.pose({L:[-.4,1.12+D,.22],R:[.38,.82+.34*T,.22],hop:0,nod:-.2-.17*T,turn:.18,tilt:-.025}),o.fB.pose({L:[-.44,.88+.28*T,.25],R:[.38,1.06+D,.24],hop:0,nod:-.14-.17*T,turn:-.22,tilt:.025})}o.fA.root.rotation.y=2.7,o.fB.root.rotation.y=-2.5;let A=ot?_f[s](e):a.cam(e);if(tn(t,A,ot?.22:.7,n),S>.01){let T=S*A[3]*(v>.3?.085:.02);t.position.x+=Math.sin(n*91)*T*.5,t.position.y+=(v>.02?Math.cos(x*46.5):Math.cos(n*83))*T,t.updateMatrixWorld()}let I=Rt(e,ne.spit,ne.spit+.125);if(o.fly.visible=!ot&&I>0&&I<1,o.fly.visible){let T=1-Math.pow(1-Rt(I,0,.26),2.2),D=Math.pow(Rt(I,.74,1),2),O=Math.tan(A[6]*Math.PI/360),H=g?h/a.fly/2/O:m/a.fly/2/O/t.aspect;wf.set((g?.06:0)*H+D*H*1.5,(g?0:.02)*H+D*H*.7,-H*(1.1-.12*Rt(I,.2,.8)-.35*D)).applyMatrix4(t.matrixWorld),o.fly.position.set(0,c-1.4,1.2).lerp(wf,T),o.fly.position.y+=Math.sin(T*Math.PI)*.9,o.fly.quaternion.copy(t.quaternion),o.fly.rotateZ(-.06+(1-T)*5.2+.03*Math.sin(d*9)-D*1.4),o.fly.rotateX((1-T)*1.2-D*1.1),o.fly.rotateY(.1*Math.sin(d*5)+D*1.2),o.fly.scale.setScalar(1)}t.near=.2,t.far=80,t.updateProjectionMatrix(),t.updateMatrixWorld(),this.scene.updateMatrixWorld(!0)}},wf=new X,Jx=i=>i<.12?0:1-Math.pow(1-Vt((i-.12)/1.6),2);var Ef=(i,t)=>{let e=t==="wide";return{...i,x0:e?-6.1:-4.15,x1:e?6.1:4.15,y0:e?-.62:-.95,y1:e?5.75:7.24,m:e?-.29:-.19,c:.26,fy:-1.9,fm:0,px:0,W:e?1536:1320,H:e?800:1012,fig:e?.79:.69,stove:e?[5.55,.76]:[2.55,.63],stamp:e?[4.9,-.13,1.08]:[3.01,-.32,.91],sy:e?[4.75,.05]:[6.06,0],cam:e?de([[0,-2.2,.9,-.4,21.8,10,-26,37,-1.2],[.15,-1.6,1.02,-.2,22.4,9,-24,37,-.8],[.34,-.65,.57,-.1,21.5,9,-15,37,-.35],[.53,.28,.58,-.1,21.6,9,-1,37,0],[.67,.85,1,-.1,21.8,10,13,37,.3],[1,.85,1,-.1,21.8,10,13,37,.3]]):de([[0,-.17,2,-.1,29.4,8,-14,38,-.7],[.15,-.15,2,-.1,28.8,8,-12,38,-.5],[.34,-.1,2.1,-.1,27.9,7,-7,38,-.2],[.53,.05,1.9,-.1,27.5,6,-1,38,0],[.67,.22,1.75,-.1,28,7,9,38,.24],[1,.22,1.75,-.1,28,7,9,38,.24]])}},Tf=i=>({confirmed:"\u5DF2\u786E\u8BA4",disputed:"\u6709\u4E89\u8BAE",unknown:"\u5F85\u6838\u5BF9",unverified:"\u5F85\u6838\u5BF9"})[i]||"\u5F85\u6838\u5BF9",jx=()=>Dt.facts.find(i=>i.status==="disputed")||Dt.facts.find(i=>i.status!=="confirmed")||Dt.facts[0],xl=()=>Math.min(Dt.factCount,Dt.confirmed),Af=i=>String(i).padStart(2,"0");function Rf(i,t){let e=document.createElement("canvas");e.width=i.W,e.height=i.H;let n=e.getContext("2d"),s=Ie(t?131:137),r=i.W/(i.x1-i.x0),o=i.H/(i.y1-i.y0),a=v=>(v-i.x0)*r,u=v=>(i.y1-j(i.y0,i.y1,(v+.62)/6.37))*o;n.fillStyle="#000",n.fillRect(0,0,i.W,i.H),n.textBaseline="middle",n.textAlign="left",n.lineCap="round";let l="#f00",c="#0f0",m="#00f",h=(v,M,L,R,A=l,I="Bao",T="left")=>{n.save(),n.translate(a(M),u(L)),n.scale(r/o,1),n.fillStyle=A,n.textAlign=T,n.font=`${R*o}px ${Ne(I)}`,n.fillText(v,0,0),n.restore()},f=(v,M,L,R,A=.018,I=c)=>{n.strokeStyle=I,n.lineWidth=A*o,n.beginPath(),n.moveTo(a(v),u(M));for(let T=1;T<=9;T++){let D=T/9;n.lineTo(a(j(v,L,D))+(s()-.5)*r*.012,u(j(M,R,D))+(s()-.5)*o*.018)}n.stroke()},g=(v,M,L,R,A=c,I=.017)=>{f(v,M,v+L,M,I,A),f(v+L,M,v+L,M-R,I,A),f(v+L,M-R,v,M-R,I,A),f(v,M-R,v,M,I,A)},x=i.x1-i.x0,p=x>10,d=i.x0+.42,_=p?1.84:1.2,b=p?3.65:2.73,y=i.x1-_-.36,E=(v,M,L,R,A,I,T=.82,D=l,O="Bao")=>{let H=ts(v,R,I);return H.forEach((F,z)=>h(F,M,L-z*T,A,D,O)),H.length};if(t){h(Dt.synthetic?"\u793A\u610F\u7A3F\u7B7E":"\u5F85\u6838\u7A3F\u7B7E",d,5.23,p?.29:.28,c,"Shou"),f(d,4.97,d+b,4.97,.024,l);let v=Dt.title||"\u7B49\u5F85\u9009\u9898\u5185\u5BB9";E(v,d,4.4,p?6:5,p?.62:.49,3,p?.8:.67,l,"Bao"),f(d,2.24,d+b,2.24,.019,c);let M=jx();h(M?"\u6458\u51FA\u4E00\u6761\u4E3B\u5F20":"\u5F85\u53D6\u4E3B\u5F20",d,1.93,.26,c,"Shou"),E(M?.claim||"\u5C1A\u672A\u6536\u5230\u5F85\u6838\u5185\u5BB9",d,1.5,p?10:8,p?.36:.32,3,.45,l,"Shou");let L=M?Tf(M.status):"\u7B49\u5F85\u8D44\u6599",R=M?.status==="disputed"?m:c;h(L,d,-.04,.36,R,"Bao"),f(d,-.28,d+Math.min(b,L.length*.4+.16),-.28,.045,R),h("\u7EBF\u7D22",_,4.66,p?.66:.48,c,"Shou"),h("\u4E0D\u662F\u4E8B\u5B9E",_,3.85,p?.58:.42,c,"Shou");for(let A=0;A<4;A++)f(_,2.8-A*.34,_+y*(.88-A*.085),2.78-A*.34,.015,c)}else{h("\u539F\u4EF6 / \u5BF9\u7167",_,5.21,.3,c,"Shou"),f(_,4.97,_+y,4.97,.023,l);let v=Dt.sources.slice(0,2);v.forEach((R,A)=>{let I=4.55-A*1.33;h("\u539F\u4EF6 "+Af(A+1),_,I,.23,c,"Shou"),E(R.title,_,I-.37,p?10:7,p?.35:.32,2,.39,l,"Bao"),f(_,I-1.12,_+y,I-1.12,.015,c)}),v.length||(E("\u5C1A\u672A\u6536\u5230\u539F\u59CB\u6750\u6599",_,4.3,p?9:7,.34,2,.43,l,"Shou"),f(_,3.2,_+y,3.2,.016,c));let M=Dt.factCount,L=xl();if(h("\u6838\u9A8C\u8BB0\u5F55",_,1.35,.25,c,"Shou"),h(`\u5DF2\u786E\u8BA4 ${L} / ${M}`,_,.86,p?.43:.38,l,"Bao"),h(M===0?"\u7B49\u5F85\u4E8B\u5B9E\u63D0\u53D6":L<M?"\u5176\u4F59\u4E3B\u5F20\u5C1A\u5F85\u6838\u5B9A":"\u5F53\u524D\u4E3B\u5F20\u5747\u5DF2\u786E\u8BA4",_,.36,p?.26:.23,c,"Shou"),L>0){let R=i.stamp[0]-(p?.53:.38),A=-.11;g(R,A+.16,p?1.06:.83,.34,m,.028),h("\u6838\u9605",R+.15,A-.005,p?.24:.2,m,"Bao")}}let S=new Qe(e);return S.colorSpace=De,S.generateMipmaps=!0,S.minFilter=Ue,S.anisotropy=4,S}var Qx="#e8dec6",yu="#17383a";function Mu(i,t,e,n){let s=i.ctx,r=i.canvas,o=Ie(n+521),a=r.width,u=r.height;s.clearRect(0,0,a,u),s.fillStyle="rgba(12,30,31,.5)",s.fillRect(13,16,a-23,u-22);let l=(f,g)=>{s.fillStyle=g,s.beginPath(),f.forEach(([x,p],d)=>s[d?"lineTo":"moveTo"](x,p)),s.closePath(),s.fill()};l([[18,12],[a-20,8],[a-12,u-20],[25,u-9]],"#b9aa8b"),l([[9,5],[a-25,7],[a-8,u-33],[a-39,u-6],[14,u-10]],Qx),s.save(),s.beginPath(),s.moveTo(9,5),s.lineTo(a-25,7),s.lineTo(a-8,u-33),s.lineTo(a-39,u-6),s.lineTo(14,u-10),s.closePath(),s.clip();for(let f=0;f<1500;f++){let g=o()*a,x=o()*u;s.fillStyle=o()>.5?"rgba(73,63,42,.07)":"rgba(255,251,227,.20)",s.fillRect(g,x,1+o()*3,1+o()*1.5)}let c=(f,g=1)=>{s.strokeStyle="rgba(31,58,56,.27)",s.lineWidth=2*g,s.beginPath(),s.moveTo(31,f),s.lineTo(a-40,f+(o()-.5)*2),s.stroke()};s.fillStyle=yu,s.textBaseline="middle",s.font=`28px ${Ne("Shou")}`,s.fillText((e?"\u4E3B\u5F20 ":"\u6765\u6E90 ")+Af(n+1),32,51),c(79,1.2);let m=(e?t?.claim:t?.title)||"\u5F85\u6536\u6750\u6599",h=ts(m,10,2);if(s.font=`40px ${Ne("Bao")}`,h.forEach((f,g)=>s.fillText(f,32,111+g*48)),c(196),s.font=`27px ${Ne("Shou")}`,e){let f=Tf(t?.status);s.fillStyle=t?.status==="disputed"?"#99483f":yu,s.fillText(f,32,227),t?.status==="confirmed"&&(s.strokeStyle=yu,s.lineWidth=6,s.beginPath(),s.moveTo(a-75,214),s.lineTo(a-62,229),s.lineTo(a-40,199),s.stroke())}else s.fillStyle="rgba(23,56,58,.75)",s.fillText((t?.platform||t?.kind||"\u539F\u59CB\u6750\u6599").slice(0,12),32,227);l([[a-39,u-6],[a-36,u-38],[a-8,u-33]],"#c7baa0"),s.restore(),s.save(),s.translate(a*.49,21),s.rotate(-.13+(o()-.5)*.08),l([[-58,-21],[57,-19],[55,15],[-61,18]],"rgba(194,183,145,.89)");for(let f=-55;f<55;f+=8)s.strokeStyle="rgba(108,98,71,.10)",s.beginPath(),s.moveTo(f,-14),s.lineTo(f+4,14),s.stroke();s.restore(),i.tex.needsUpdate=!0}function Su(i,t,e,n,s,r,o,a){let u=document.createElement("canvas");u.width=512,u.height=270;let l=new Qe(u);l.colorSpace=De,l.minFilter=Ue,l.anisotropy=4;let c=new Bn(s,r,9,5),m=c.attributes.position;for(let g=0;g<m.count;g++){let x=m.getX(g)/s+.5,p=m.getY(g)/r+.5;m.setZ(g,.12*x*x*(1-p)*(.4+p)+.055*Math.sin(Math.PI*x)*Math.sin(Math.PI*p))}c.computeVertexNormals();let h=new Zs({map:l,transparent:!0,alphaTest:.2,side:ge,depthWrite:!0}),f=new zt(c,h);return f.position.set(t,e,n),f.rotation.z=o,f.renderOrder=2,f.frustumCulled=!1,i.add(f),{mesh:f,canvas:u,ctx:u.getContext("2d"),tex:l,index:a,x:t,y:e,z:n,angle:o}}function Cf(i,t,e,n){let s=e==="wide",r=new ue(705),o=xe(9145459),a=xe(12168849),u=xe(7967114);r.jit=.024;let l=-3.28,c=s?11.8:7.5,m=s?11.6:7.45;r.quad([m,-4.15,4.5],[m,-4.15,-5],[m,11,-5],[m,11,4.5],w.roofD,{dark:.28});for(let U=0;U<6;U++)r.line([[m-.024,-4.1,-4.6+U*1.55],[m-.024,10,-4.6+U*1.55]],1.45);for(let U of[-2.9,.5,3.9]){r.box(m-.48,U,-.9,.92,.15,5.4,w.woodD,{lw:2.6});for(let k=0;k<7;k++){let q=-3.05+k*.65,et=.53+k%3*.21;r.box(m-.64,U+.15,q,.52,et,.36+k%2*.11,k%3===0?w.kraft:k%3===1?w.wallR:w.roof,{lw:1.3,lean:k%4===0?.04:0}),r.line([[m-.92,U+.32,q-.12],[m-.92,U+.32,q+.12]],1)}}r.box(m-.12,-4.13,-.85,.26,8.1,.22,w.wood,{lw:1.8});let h=t.y1,f=h+.68;r.tube([[t.x0-.46,f,-.45],[t.x1+.46,f,-.45]],.067,a,{seg:8});for(let U of[t.x0+.28,t.x1-.28])r.tube([[U,f,-.45],[U+.015,h+.12,.03]],.018,w.ink,{seg:5}),r.box(U,h-.08,.095,.27,.24,.18,u,{lw:1.65}),r.tube([[U-.1,h+.15,.185],[U,h+.26,.185],[U+.1,h+.15,.185]],.021,a,{seg:5});for(let U of[-c,-c*.55,c*.55,c])r.box(U,-4.05,l,.22,11.5,.36,o,{lw:2.6});for(let U of[-3.2,-.25,2.75,5.7,7.7])r.box(0,U,l,2*c,.17,.78,w.woodD,{lw:2.5}),r.box(0,U-.055,l+.46,2*c,.11,.1,a,{lw:1.4});for(let U of[-1,1])for(let k=0;k<2;k++){let q=U*(s?9.12:5.7),et=-3.05+k*.78;r.box(q,et,-2.82,s?3.65:2.05,.64,.75,w.wood,{lw:2.1,grime:.1}),r.box(q,et+.2,-2.35,.68,.27,.07,w.trim,{lw:1.3}),r.tube([[q-.23,et+.23,-2.22],[q-.23,et+.34,-2.1],[q+.23,et+.34,-2.1],[q+.23,et+.23,-2.22]],.032,u,{seg:5});for(let ft=0;ft<4;ft++)r.line([[q-.3+ft*.13,et+.37,-2.26],[q-.22+ft*.13,et+.37,-2.26]],.7)}let g=s?-5.22:-2.75,x=-2.98,p=3.12;r.box(g,x,p,s?4.55:2.9,.19,1.85,w.wall2,{lw:3}),r.box(g,x-.33,p+.09,s?4.05:2.58,.35,1.49,w.wood,{lw:2.1,grime:.1}),r.box(g-.25,x-.25,p+.86,.97,.25,.11,w.woodD,{lw:1.4}),r.tube([[g-.49,x-.12,p+.95],[g-.02,x-.12,p+.95]],.04,u,{seg:6});for(let U of[-1,0,1])r.line([[g-(s?2.16:1.33),x+.196,p+U*.48],[g+(s?2.16:1.33),x+.196,p+U*.47]],1);for(let U of[-1,1])for(let k of[-1,1])r.box(g+U*(s?1.93:1.13),-4.12,p+k*.71,.19,1.19,.19,w.wood,{lw:2.1});for(let U=0;U<4;U++)r.box(g-.43,x+.2+U*.048,p+.04,s?1.73:1.2,.044,1.06,U===2?a:w.paper,{lw:1.15,rot:(U-1.5)*.056});let d=g+(s?1.56:.95),_=x+.255,b=p+.48;r.tube([[d-.49,_,b-.18],[d+.31,_,b+.16]],.037,w.wood,{seg:6}),r.tube([[d+.31,_,b+.16],[d+.46,_,b+.22]],[.037,.003],w.ink,{seg:6});let y=new ue(718),E=[];y.jit=.006;for(let U=0;U<=24;U++){let k=U/24*Math.PI*2;E.push([Math.cos(k)*.34,.65+Math.sin(k)*.34,0])}y.tube(E,.036,u,{seg:8}),y.tube([[0,.31,0],[0,.045,0]],.053,w.woodD,{seg:7}),y.lathe(0,0,0,[[.048,0],[.059,.03],[.053,.08]],8,a,{rings:[[0,1]]});let S=new Yt;for(let[U,k,q]of[[y.merged(),i.fill(),10],[y.geometry("round"),i.hull(),11],[an(y.lines,{order:!1}),i.line({},{uDraw:{value:1}}),12]]){let et=new zt(U,k);et.frustumCulled=!1,et.renderOrder=q,S.add(et)}n.add(S);let v=[g+(s?1.12:.68),x+.24,p+.64];S.position.set(...v),S.rotation.set(-Math.PI/2,0,-.2);let M=s?-7.25:-3.45,L=s?6.52:8,R=s?.7:.22;r.tube([[M-.62,L+1.1,-2.75],[M-.56,L+.94,-1.7],[M+.05,L+.7,R],[M+.18,L+.45,R]],.075,u,{seg:7}),r.lathe(M+.18,L,R,[[.55,0],[.52,.06],[.25,.42],[.18,.52],[.1,.56]],14,w.roof,{rings:[[0,2.1],[2,1.5]]}),r.lathe(M+.18,L-.065,R,[[.46,0],[.46,.07],[.05,.08]],16,w.lamp,{win:1,hull:!1});let A=new zt(r.merged(),i.fill());A.frustumCulled=!1,n.add(A);let I=new zt(r.geometry("round"),i.hull());I.frustumCulled=!1,I.renderOrder=1,n.add(I);let T=new zt(an(r.lines,{order:!1}),i.line({},{uDraw:{value:1}}));T.frustumCulled=!1,T.renderOrder=5,n.add(T);let D=[],O=s?[[-8.25,4.25],[-9.62,1.2],[-6.85,-1.72],[8.16,4.1],[9.52,1.08],[6.84,-1.5]]:[[-3.65,6.99],[-4.96,3.8],[-3.82,-1.38],[3.6,7.04],[5.03,3.75],[3.67,-1.34]],H=s?[3.02,1.52]:[2.36,1.19];for(let U=0;U<O.length;U++){let[k,q]=O[U];D.push(Su(n,k,q,-2.62+U%3*.018,H[0],H[1],[-.11,.09,-.07,.08,-.085,.07][U],U))}let F=[];for(let U=0;U<2;U++)F.push(Su(n,s?7.75+U*1.77:2.38+U*1.85,s?.05:-2.35,-1.93,s?2.53:1.91,s?1.34:1.02,U?.1:-.11,6+U));let z=Su(n,g+.38,x+.226,p-.21,s?1.57:1.05,s?.83:.55,.09,12);return z.mesh.rotation.set(-Math.PI/2,0,.09),z.mesh.position.set(g+.38,x+.227,p-.21),{cards:D,facts:F,deskCard:z,loupe:S,loupeRest:v,desk:[g,x,p],lamp:[M+.18,L-.12,R+.4],version:-1}}function Pf(i,t,e){i.version!==Dt.version&&(i.cards.forEach((n,s)=>{let r=Dt.sources[s];n.mesh.visible=!!r,r&&Mu(n,r,!1,s)}),i.facts.forEach((n,s)=>{let r=Dt.facts[s];n.mesh.visible=!!r,r&&Mu(n,r,!0,s)}),i.deskCard.mesh.visible=!!Dt.sources[0],Dt.sources[0]&&Mu(i.deskCard,Dt.sources[0],!1,0),i.version=Dt.version),[...i.cards,...i.facts].forEach((n,s)=>{let r=it(t,.12+s*.012,.29+s*.012);n.mesh.position.set(n.x,n.y-(1-r)*.075,n.z+r*.035),n.mesh.rotation.z=n.angle+Math.sin(e*1.15+s*.8)*.006*r,n.mesh.rotation.x=(1-r)*-.06,n.mesh.rotation.y=(s<3?-.06:.05)*r})}var If={tall:{px:-1.05,x0:-6.4,x1:6.4,y0:-3.75,y1:7.6,m:-.32,c:.35,fy:-1.22,fm:.1,W:1476,H:1310,fig:1.12,stove:[1.75,.8],rows:[["\u9694\u58C1\u7684",3.78,1.72,0],["\u4ED9\u4EBA\u638C",2.02,1.72,0],["\u5F00\u82B1\u4E86",.26,1.72,0]],claim:[["\u4E00\u591C",-1.88,.9,-1.6],["\u4E09\u5341\u6735",-2.92,.95,-1.15]],stamp:[-.95,-2.45,2.5],cactus:[2,-1.17,1],say:["\u67E5\u5230 1 \u6735",2,-2,.37],sy:[6,-1.05],cam:de([[0,-.2,1.6,0,14.5,1,-7,35,-5],[.1,-.1,1.5,0,14.5,1,-4,35,-3],[.34,0,-.62,0,20,2,5,35,0],[.6,0,-.7,0,20,2,3,35,0],[.685,-.45,-1.35,.6,17.6,5,32,35,-3],[.775,-.35,-1.35,.6,17.2,5,29,35,-2],[.86,0,-.9,0,19.2,3,12,35,0],[1,0,-.62,0,20,2,5,35,0]])},wide:{px:-5,x0:-13,x1:13,y0:-3.75,y1:7.8,m:-.8,c:.55,fy:-1.62,fm:.04,W:2048,H:910,fig:1.25,stove:[1.9,1.05],rows:[["\u9694\u58C1\u7684\u4ED9\u4EBA\u638C",2.95,2.8,0],["\u5F00\u82B1\u4E86",-.02,2.8,.4]],claim:[["\u4E00\u591C\u4E09\u5341\u6735",-2.68,1.5,-5.6]],stamp:[-4.2,-2.65,3.2],cactus:[6.9,-1.35,2.35],say:["\u67E5\u5230 1 \u6735",6.9,-3.12,.72],sy:[6.2,-1.4],cam:de([[0,0,2,0,13,1,-8,35,-5],[.1,0,1.9,0,13,1,-5,35,-3],[.34,0,-.4,0,20,2,6,35,0],[.6,0,-.5,0,20,2,3,35,0],[.685,-1.2,-1.5,.4,15,5,34,35,-3],[.775,-1.2,-1.5,.4,14.6,5,31,35,-2],[.86,-.2,-.7,0,18.8,3,12,35,0],[1,0,-.4,0,20,2,6,35,0]])}},Lf=`
uniform vec4 uBox; uniform vec4 uCut;       // \u7EB8\u7684\u8303\u56F4\uFF1B\u6495\u53E3\u659C\u7387\u3001\u504F\u79FB\uFF0C\u6389\u843D\u7EBF\u9AD8\u5EA6\u3001\u659C\u7387
uniform float uTearY, uGap, uSewY, uSlit;
uniform sampler2D uNoise2;
float jag(float y){ return (textureLod(uNoise2,vec2(y*.043,.31),0.).r-.5)*1.5+(textureLod(uNoise2,vec2(y*.23,.77),0.).r-.5)*.34+(textureLod(uNoise2,vec2(y*1.1,.13),0.).r-.5)*.10; }
float tearX(float y){ return uCut.x*y+uCut.y+jag(y); }
float flapY(float x){ return uCut.z+uCut.w*x+(textureLod(uNoise2,vec2(x*.09,.55),0.).r-.5)*.7+(textureLod(uNoise2,vec2(x*.6,.2),0.).r-.5)*.16; }
float opened(float y){ return smoothstep(0.,1.,clamp((y-uTearY)/3.4,0.,1.)); }
float gapAt(float y){ float s=smoothstep(0.,1.,clamp((y-uSewY)/1.3,0.,1.)); return opened(y)*mix(uGap, uSlit, s); }
`,tv=`
${wn}
${Lf}
uniform float uSide, uPeel, uTick, uTime; uniform float uShrink, uFoldW; uniform vec4 uFall; uniform vec3 uPivot;  // \u9762\uFF1A-1 \u5DE6 1 \u53F3\uFF1B\u6389\u843D\uFF1A\u65CB\u8F6C\u3001x\u3001y\u3001z
varying vec2 vQ; varying float vD, vCurl, vO, vBack; varying vec3 vN;
void main(){
  float y=position.y, tx=tearX(y), far=uSide<0.?uBox.x:uBox.y;
  float x=mix(tx, far, position.x), dT=abs(x-tx);
  vQ=vec2(x,y); vD=dT; float o=opened(y), g=gapAt(y);
  vec3 p=vec3(x+uSide*g*.5*(1.-.9*smoothstep(0.,uFoldW,dT)), y, 0.), n=vec3(0.,0.,1.); vCurl=0.; vBack=0.;
  float lift=o*exp(-dT*1.15)*(g/max(uGap,.01))*min(1.,uGap*.75);
  p.z+=lift*.95; p.x+=uSide*lift*.25; n=normalize(vec3(-uSide*-lift*1.1,0.,1.)); vCurl=lift;
  p.z+=.10*sin(x*.7+y*.5+uTime*.8)*(.4+o*.6)*smoothstep(0.,1.5,dT);
  if(uPeel>.0001){                                   // \u53F3\u534A\u5F20\u9EC4\u7684\u6574\u7247\u5377\u8D70
    float W=uBox.y-uBox.x, k=clamp(uPeel*1.5-(uBox.w-y)/(uBox.w-uBox.z)*.5,0.,1.); float c=k*k*W*1.15, R=mix(.5,1.5,k), a=c-dT;
    p=vec3(x,y,.06); n=vec3(0.,0.,1.);
    if(a>0.){ float th=min(a/R,3.14159); p.x=tx+c-R*sin(th)+max(a-3.14159*R,0.); p.z=R*(1.-cos(th))+.06; n=vec3(sin(th),0.,cos(th)); vCurl=th; vBack=step(1.5708,th); }
  }
  if(uFall.w>-90.){ vec3 q=p-uPivot; float c=cos(uFall.x), s=sin(uFall.x); float b=uFall.w*.5; q.z+=b*q.x*q.x*.10; q=vec3(c*q.x-s*q.y, s*q.x+c*q.y, q.z); float c2=cos(b),s2=sin(b); q=vec3(q.x,c2*q.y-s2*q.z,s2*q.y+c2*q.z); q.z+=sin(q.x*2.3+q.y)*.35*b; q*=1.-uShrink*smoothstep(.05,.80,uFall.w); p=uPivot+q+vec3(uFall.y,uFall.z,smoothstep(0.,.4,uFall.w)*1.7); vCurl=b*.4; }
  vN=n; vO=o;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,ev=`
${wn}
${Vn}
${Lf}
uniform sampler2D uText; uniform vec3 uHot, uInk, uPaper; uniform float uSide, uPeel, uKind, uFlap, uStamp, uBurn; uniform float uTime, uPrint, uArchive;
varying vec2 vQ; varying float vD, vCurl, vO, vBack; varying vec3 vN;
void main(){
  // uKind: 0 \u5DE6\u534A\u9EC4\u7EB8  1 \u53F3\u534A\u539F\u4EF6  2 \u5377\u8D70\u7684\u90A3\u534A\u9EC4\u7EB8  3 \u6389\u4E0B\u53BB\u7684\u4E00\u6761
  float fl=vQ.y-flapY(vQ.x); float bottom=vQ.y-uBox.z-(texture2D(uNoise,vec2(vQ.x*.08,.4)).r-.5)*.5-.2; if(bottom<0.) discard;
  float fe=1e3;
  if(uKind<.5){ if(fl<0.) discard; fe=mix(1e3,fl,uFlap); } if(uKind>2.5){ if(fl>0.) discard; fe=mix(1e3,-fl,uFlap); }
  float n1=texture2D(uNoise,vQ*.33).r-.5, n2=texture2D(uNoise,vQ*1.1+uFrame*.07).g-.5;
  float open=smoothstep(0.,.05,vO);
  float ed=mix(1e3,vD,open); float e=min(ed,fe);
  bool doc=uKind>.5&&uKind<1.5;
  vec3 c=doc?uPaper:uHot;
  vec2 uv=(vQ-uBox.xz)/(uBox.yw-uBox.xz);
  vec4 tx=texture2D(uText,uv);
  float fw=fwidth(vQ.y);
  if(uArchive>.5){
    // Real paper stock, subtle registration and graphite. Only an explicit
    // disputed claim uses cinnabar; all other marks remain graphite/ink.
    c=doc?mix(uPaper,vec3(.88,.84,.73),.22):mix(uPaper,uHot,.48);
    float soft=exp(-dot((vQ-vec2(-1.8,3.6))*.17,(vQ-vec2(-1.8,3.6))*.17));
    float grain=(texture2D(uNoise,vQ*.79).b-.5)*.10+(texture2D(uNoise,vQ*.11).r-.5)*.065;
    float fiber=texture2D(uNoise,vec2(vQ.x*1.15,vQ.y*.065)).g-.5;
    float edgeDist=min(min(vQ.x-uBox.x,uBox.y-vQ.x),uBox.w-vQ.y);
    c*=.88+.12*soft+grain+fiber*.032;
    c=mix(c,uInk,(1.-smoothstep(.025,.19,edgeDist+n1*.08))*.15);
    float reveal=smoothstep(0.,.1,uPrint*1.35-(uBox.w-vQ.y)/(uBox.w-uBox.z)+n1*.2);
    if(vBack<.5){
      c=mix(c,uInk,smoothstep(.24,.59,tx.g)*.67*reveal);
      c=mix(c,uInk,smoothstep(.25,.62,tx.r)*(.95+grain*.25)*reveal);
      float hueMask=smoothstep(.3,.64,tx.b)*reveal;
      if(!doc)c=mix(c,vec3(.53,.24,.19),hueMask*.94);
      else c=mix(c,uInk,hueMask*uStamp*(.72+.26*step(-.3,n1+n2*.4)));
    }else c*=vec3(.92,.91,.85);
  }else{
    if(vBack<.5) c=mix(c,uInk,smoothstep(.35,.6,tx.r)*(doc?.93:1.)*smoothstep(0.,.1,uPrint*1.35-(uBox.w-vQ.y)/(uBox.w-uBox.z)+n1*.2)); else c*=vec3(.90,.93,.72);
    if(uKind>2.5&&uStamp>.5){ float wear=step(-.36,n2+n1*.35); c=mix(c,uInk,smoothstep(.35,.6,tx.g)*wear); c=mix(c,uHot,smoothstep(.35,.6,tx.b)); }
  }
  // \u8D77\u7FD8\u5904\u7684\u6392\u7EBF
  float s=(vQ.x*.75+vQ.y*.66)*7.5; float ln=1.-smoothstep(.16,.24,abs(fract(s+n1*.7)-.5));
  float sh=0.;
  if(uPeel>0.) sh=smoothstep(.5,.62,abs(sin(vCurl))*step(.01,vCurl)*.9+n1*.2)*step(vCurl,2.9);
  else sh=smoothstep(.30,.36,vCurl*1.0+n1*.22);
  if(doc) sh=max(sh, open*smoothstep(1.5,1.2,vD+n1*1.2)*smoothstep(.5,1.1,gapAt(vQ.y)));
  c=mix(c,uInk,sh*ln*.8);
  // \u6495\u53E3\uFF1A\u767D\u82AF\u548C\u4E00\u9053\u58A8\u8FB9
  float rim=.13+.10*(texture2D(uNoise,vQ*.9).r)+n2*.05;
  if(doc) rim*=.5;
  c=mix(c,uPaper*1.02,smoothstep(rim+fw,rim-fw,e));
  float lw=uPx*2.3*fw; c=mix(c,uInk,smoothstep(lw+fw*.6,lw-fw*.6,abs(e-lw*.4)));
  c=mix(c,uInk,smoothstep(lw+fw*.6,lw-fw*.6,bottom));
  if(uArchive>.5){
    float de=min(min(vQ.x-uBox.x,uBox.y-vQ.x),uBox.w-vQ.y);
    c=mix(c,uInk,.55*(1.-smoothstep(lw*.30,lw+fw,abs(de+fw*(n1+.1)))));
    c=mix(c,uInk,.18*(1.-smoothstep(.02,.15,bottom)));
  }
  if(!doc) c=mix(c,uInk,.55*smoothstep(uPx*1.1*fw,uPx*.5*fw,abs(e-rim))*step(-.1,n2));
  if(uBurn>0.){ float b=uBurn*1.4-.2-(vQ.y-uBox.z)*.12+n1*.8; if(b>.5) discard; c=mix(c,uInk,smoothstep(.2,.45,b)); }
  vec2 g=gl_FragCoord.xy/uPx; if(doc) c*=1.-(texture2D(uNoise,g/300.).b-.5)*.11;
  gl_FragColor=vec4(c,1.);
}`;function vl(i,t){if(ot)return Rf(i,t);let e=document.createElement("canvas");e.width=i.W,e.height=i.H;let n=e.getContext("2d"),s=Ie(t?3:4),r=i.W/(i.x1-i.x0),o=i.H/(i.y1-i.y0),a=f=>(f-i.x0)*r,u=f=>(i.y1-f)*o;n.fillStyle="#000",n.fillRect(0,0,i.W,i.H),n.textAlign="center",n.textBaseline="middle",n.lineCap="round";let l=(f,g,x,p,d,_=0)=>{n.save(),n.translate(a(g),u(x)),n.scale(r/o,1),n.rotate(_),n.font=`${p*o}px ${ot?Ne(d):d}`,n.fillText(f,0,p*o*.04),n.restore()},c=(f,g,x,p,d)=>{n.lineWidth=d*o,n.beginPath();for(let _=0;_<=8;_++){let b=_/8;n[_?"lineTo":"moveTo"](a(f+(x-f)*b+(s()-.5)*.05),u(g+(p-g)*b+(s()-.5)*.05))}n.stroke()};n.fillStyle=n.strokeStyle="#f00";let m=(f,g)=>f.forEach(([x,p,d,_])=>[...x].forEach((b,y)=>l(b,_+(y-(x.length-1)/2)*d,p+(t?(s()-.5)*.12:0),d*(t?1.03:1.06),g,t?(s()-.5)*.08:0)));if(m(i.rows,t?"Shou":"Bao"),t){m(i.claim,"Shou"),i.claim.forEach(([_,b,y,E])=>c(E-_.length*y*.52,b-y*.6,E+_.length*y*.5,b-y*.56,.07));let[f,g,x]=i.stamp;n.save(),n.globalCompositeOperation="lighter",n.fillStyle=n.strokeStyle="#0f0",n.translate(a(f),u(g)),n.scale(r/o,1),n.rotate(-.16);let p=x*o,d=p*.46;n.fillRect(-p/2,-d/2,p,d),n.fillStyle=n.strokeStyle="#00f",n.lineWidth=p*.016,n.strokeRect(-p/2+p*.045,-d/2+p*.045,p*.91,d-p*.09),n.font=`${p*.29}px ${ot?Ne():"Bao"}`,n.fillText(ot?Dt.facts.some(_=>_.status==="disputed")?"\u6709\u4E89\u8BAE":"\u5F85\u6838\u5BF9":"\u5BF9\u4E0D\u4E0A",0,p*.012),n.restore()}else{i.rows.forEach(([,M,L])=>{for(let R=i.x0;R<i.x1;R+=3.2)c(R,M-L*.53,R+3.2,M-L*.53,.035)});let[f,g,x]=i.cactus,p=(M,L)=>{n.lineWidth=L*o,n.beginPath(),M.forEach(([R,A],I)=>n[I?"lineTo":"moveTo"](a(f+R*x),u(g+A*x))),n.stroke()},d=.045*Math.sqrt(x),_=(M,L,R,A,I,T)=>{let D=[];for(let O=0;O<=14;O++){let H=I+(T-I)*O/14;D.push([M+Math.cos(H)*R,L+Math.sin(H)*A])}return D};if(ot){p([[-.45,-.4],[-.45,.46],[.38,.46],[.38,-.4],[-.45,-.4]],d*1.4);for(let M=0;M<4;M++)p([[-.29,.24-M*.16],[.22-(M===3?.18:0),.24-M*.16]],d)}else{p([[-.17,-.25],..._(0,.42,.17,.14,Math.PI,0),[.17,-.25]],d*1.3),p([[-.17,0],[-.34,.02],..._(-.38,.22,.07,.08,0,Math.PI).reverse().reverse(),[-.47,0],[-.38,-.12],[-.17,-.13]],d*1.2),p([[.17,.12],[.3,.14],[.3,.28],..._(.36,.3,.06,.07,Math.PI,0),[.43,.08],[.34,0],[.17,0]],d*1.2),p([[-.28,-.26],[.28,-.26],[.2,-.55],[-.2,-.55],[-.28,-.26]],d*1.4);for(let M=0;M<9;M++){let L=-.1+M%3*.1,R=-.12+(M/3|0)*.19;p([[L,R],[L+.02,R+.07]],d*.8)}for(let M=0;M<6;M++)p([[-.2+M*.07,-.5],[-.16+M*.07,-.32]],d*.6);for(let M=0;M<6;M++){let L=M/6*6.283;p(_(Math.cos(L)*.07,.63+Math.sin(L)*.07,.05,.05,0,6.283),d)}}let[b,y,E,S]=i.say;n.font=`${S*o}px ${ot?Ne():"Bao"}`,n.save(),n.translate(a(y),u(E)),n.scale(r/o,1);let v=n.measureText(b).width/o;n.fillText(b,0,0),n.restore(),c(y-v/2,E-S*.62,y+v/2,E-S*.62,.05)}let h=new Qe(e);return h.colorSpace=De,h.generateMipmaps=!0,h.minFilter=Ue,h.anisotropy=4,h}var qe={hit:.705,fall:.815,burn:.915},_l=class{constructor(t){this.E=t,this.scene=new Ni,this.cache={};let e=t.decal.box,n=this.scene;this.N=23;let s=t.u.uNoise.value.image;this.nz=(c,m)=>{let h=s.width;c=(c%1+1)%1*h-.5,m=(m%1+1)%1*h-.5;let f=Math.floor(c),g=Math.floor(m),x=c-f,p=m-g,d=(_,b)=>s.data[((b+h)%h*h+(_+h)%h)*4]/255;return(d(f,g)*(1-x)+d(f+1,g)*x)*(1-p)+(d(f,g+1)*(1-x)+d(f+1,g+1)*x)*p};let r=0;this.fig=Qi(t.figMats(0,0),e,{coat:w.mid,trousers:w.dark,glasses:!0,apron:w.trim}),this.sew=new Yt,this.sew.add(this.fig.root),n.add(this.sew),this.boss=Qi(t.figMats(0,0),e,{coat:w.dark,trousers:w.woodD,scarf:w.trim}),ot&&(this.inspector=Qi(t.figMats(0,0),e,{coat:w.mid,trousers:w.dark,glasses:!0,apron:w.trim}),n.add(this.inspector.root),this.inspector.root.traverse(c=>{c.isMesh&&(c.renderOrder=c.material===this.inspector.lineMat?12:10)})),this.sew.traverse(c=>{c.isMesh&&(c.renderOrder=c.material===this.fig.lineMat?12:10)});let o=new ue(6);o.jit=.02,o.box(0,-.06,.02,.95,.09,.42,w.wood,{lw:2.2}),this.addKit(o,this.sew,this.fig,10);let a=new ue(7);a.lathe(0,0,0,[[.004,-1.05],[.055,-.2],[.06,.55],[.075,.8],[.05,.95],[.005,1]],8,w.trim,{}),a.line([[0,.72,.075],[0,.86,.07]],3),this.needle=new Yt,this.addKit(a,this.needle,this.fig,11),n.add(this.needle);let u=new ue(12);u.jit=.03,u.box(0,0,0,2.5,.5,1.3,w.kraft,{lw:3.4}),u.box(0,-.12,0,2.6,.13,1.4,w.ink,{lw:2}),u.lathe(0,.5,0,[[.52,0],[.3,.25],[.24,.9],[.42,1.3],[.46,1.6],[.3,1.86],[.02,1.9]],14,w.wall2,{rings:[[0,2.4],[3,1.8]]}),this.stamp=new Yt,this.addKit(u,this.stamp,this.boss,14),n.add(this.stamp),this.boss.root.position.set(0,1.45,.12),this.boss.root.scale.setScalar(1.15),this.boss.root.visible=!ot,this.stamp.add(this.boss.root),this.stamp.traverse(c=>{c.isMesh&&(c.renderOrder=14)});let l=[];for(let c=0;c<this.N;c++)l.push({pts:[[0,0,0],[0,0,0]],w:ot?2.8:4.4,delay:0,zb:0,chalk:0,rank:0});for(let c=0;c<14;c++)l.push({pts:[[0,0,0],[0,0,0]],w:2.6,delay:0,zb:0,chalk:0,rank:0});this.tg=an(l,{order:!1}),this.thread=new zt(this.tg,t.line({defines:{CORD:1}},{uDraw:{value:1},uMis:{value:0},uBias:{value:.05}})),this.thread.frustumCulled=!1,this.thread.renderOrder=9,n.add(this.thread)}addKit(t,e,n,s){let r=new zt(t.merged(),n.mats[0]);if(e.add(r),r.frustumCulled=!1,r.renderOrder=s,t.round.p.length){let o=new zt(t.geometry("round"),n.mats[1]);o.frustumCulled=!1,o.renderOrder=s,e.add(o)}if(t.lines.length){let o=new zt(an(t.lines,{order:!1}),n.lineMat);o.frustumCulled=!1,o.renderOrder=s+1,e.add(o)}}build(t){if(this.cache[t])return this.cache[t];let e=ot?Ef(If[t],t):If[t],n=this.E,s=new Yt,r={L:e,g:s},o=new ze,a=[],u=[],l=18,c=80;for(let F=0;F<=c;F++)for(let z=0;z<=l;z++){let U=z/l;a.push(U*U*.6+U*.4,j(e.y0,e.y1,F/c),0)}for(let F=0;F<c;F++)for(let z=0;z<l;z++){let U=F*(l+1)+z;u.push(U,U+1,U+l+2,U,U+l+2,U+l+1)}o.setAttribute("position",new je(a,3)),o.setIndex(u);let m=vl(e,!0),h=vl(e,!1);r.u={uBox:{value:new Zt(e.x0,e.x1,e.y0,e.y1)},uCut:{value:new Zt(e.m,e.c,e.fy,e.fm)},uTearY:{value:20},uGap:{value:1.5},uSewY:{value:20},uSlit:{value:-.12},uNoise2:{value:n.u.uNoise.value},uHot:{value:new X(...w.HOT)},uFlap:{value:0},uPrint:{value:1},uArchive:{value:ot?1:0},uFoldW:{value:t==="wide"?5.5:3.2},uShrink:{value:t==="wide"?.92:.86},uStamp:{value:0},uBurn:{value:0},uPivot:{value:new X(e.px,(e.fy+e.y0)/2,0)}};let f=(F,z,U,k={})=>{let q={...r.u,uSide:{value:F},uKind:{value:z},uText:{value:U},uPeel:{value:0},uFall:{value:new Zt(0,0,0,-99)},uBurn:{value:0},...k},et=new zt(o,n.mat(tv,ev,{side:ge},q));return et.frustumCulled=!1,et.renderOrder=3,s.add(et),et.u=q,et};r.doc=f(1,1,h),r.left=f(-1,0,m),r.flap=f(-1,3,m),r.peel=f(1,2,m);let g=new ue(31),x=-4.15,p=ot?5.8:3.2,d=t==="wide"?13:8,_=n.decal.box;g.jit=.05,g.quad([-d,x,p],[d,x,p],[d,x,-5],[-d,x,-5],w.snow),g.quad([-d,x-.32,p],[d,x-.32,p],[d,x,p],[-d,x,p],w.stone,{dark:.3}),g.line([[-d,x,p],[-d/3,x+.03,p],[d/3,x-.02,p],[d,x,p]],3),g.line([[-d,x-.32,p],[d/4,x-.29,p],[d,x-.33,p]],2.4);for(let F=0;F<9;F++){let z=-d+(F+.5)*d*2/9;g.line([[z,x+.01,p],[z*.98,x+.01,-4.6]],1.3)}g.quad([-d*1.5,x,-5],[d*1.5,x,-5],[d*1.5,11,-5],[-d*1.5,11,-5],w.far2);for(let F=0;F<12;F++){let z=-d*1.2+F*d*.2;g.line([[z,x,-4.95],[z+.1,11,-4.95]],1.6)}for(let F=0;F<5;F++)for(let z=0;z<(t==="wide"?9:6);z++){let U=t==="wide"?9:6,k=(z-(U-1)/2)*1.75,q=x+.2+F*1.5;g.box(k,q,-4.3,1.6,1.36,.7,w.far,{lw:1.8}),g.box(k,q+.55,-3.9,.5,.2,.12,w.mid,{lw:1.4})}let[b,y]=e.stove,E=2.2,S=E+.62*y,v=[1,0,0],M=[0,1,0];g.jit=.025;for(let[F,z]of[[-1,1],[1,1],[-1,-1],[1,-1]])g.tube([[b+F*.58*y,x+.42*y,E+z*.42*y],[b+F*.74*y,x,E+z*.55*y]],[.09*y,.06*y],w.dark);g.box(b,x+.34*y,E,1.62*y,1.36*y,1.24*y,w.door,{lw:3.6,top:.94}),g.box(b,x+1.7*y,E,1.86*y,.15*y,1.46*y,w.roof,{lw:3.2}),g.box(b,x+.26*y,E,1.78*y,.12*y,1.38*y,w.dark,{lw:2.6}),g.panel([b+.06*y,x+1*y,S],v,M,.98*y,.92*y,w.dark,{lw:3}),g.panel([b+.06*y,x+1*y,S],v,M,.8*y,.74*y,w.mid,{win:1,off:.04,lw:2.4});{let F=b-.45*y,z=-.52*y,U=.6*y,k=x+.54*y,q=x+1.46*y,et=[[F,k,S+.03],[F+z,k,S+U],[F+z,q,S+U],[F,q,S+.03]];g.poly(et,w.roof,{lw:3}),g.poly([...et].reverse(),w.roof,{});for(let ft=1;ft<4;ft++){let W=ft/4;g.line([[F+z*W,k+.2*y,S+U*W+.02],[F+z*W,q-.2*y,S+U*W+.02]],2.6)}}for(let F of[-.62,.74])for(let z of[.52,1.5])g.ball(b+F*y,x+z*y,S-.02,.045*y,w.stone,{seg:6,n:4});{let F=b-.4*y,z=x+1.85*y,U=E-.25*y;g.lathe(F,z,U,[[.3*y,0],[.3*y,.1*y],[.2*y,.12*y],[.2*y,.86*y]],12,w.roof,{rings:[[1,2.4]]}),g.lathe(F,z+.5*y,U,[[.235*y,0],[.235*y,.1*y]],12,w.stone,{rings:[[0,2],[1,2]]}),g.lathe(F,z+.98*y,U,[[.38*y,0],[.02,.22*y]],12,w.dark,{rings:[[0,2.6]]}),g.tube([[F,z+.8*y,U],[F,z+1*y,U]],.05*y,w.dark),r.chim=[F,z+1.25*y,U]}r.mouth=[b+.06*y,x+.95*y,S+.1],r.fl=x;let L=(F,z,U)=>{let k=new zt(F,z);return k.frustumCulled=!1,k.renderOrder=U,s.add(k),k},R={uRise:{value:1},uDraw:{value:1}};L(g.merged(),n.fill(),1),L(g.geometry("round"),n.hull(),2),L(an(g.lines,{order:!1}),n.line({},{uDraw:{value:1}}),6),r.fire=[0,1,2].map(F=>{let z=new ue(50+F),U=5,k=new Yt;z.jit=0;for(let q=0;q<U;q++){let et=(q-2)*.155*y,ft=(.4+z.R()*.38-Math.abs(q-2)*.07)*y,W=.105*y,ct=(z.R()-.5)*.16*y;if(q)continue;let rt=[];for(let ht=0;ht<=8;ht++)rt.push([(ht/4-1)*.33*y+(ht%2?(z.R()-.5)*.08*y:0),(ht%2?.4+z.R()*.24-Math.abs(ht-4)*.05:.15+.05*z.R())*y,.04]);for(let ht=0;ht<8;ht++)z.quad([rt[ht][0],0,.04],[rt[ht+1][0],0,.04],rt[ht+1],rt[ht],w.paper,{win:1});z.line([[-.33*y,0,.05],...rt,[.33*y,0,.05]],3),z.line([[-.1*y,.06*y,.06],[-.03*y,.2*y,.06],[.04*y,.07*y,.06]],1.8)}return this.addKit(z,k,this.fig,12),k.position.set(b+.06*y,x+.66*y,S+.09),s.add(k),k});let A=new ue(4);A.ball(0,0,0,.5,w.snow,{seg:10,n:7}),r.puff=[0,1,2,3].map(()=>{let F=new Yt;return this.addKit(A,F,this.fig,6),s.add(F),F});let I=new ue(61);I.jit=.04;let T=t==="wide",D=T?2:1.12,O=T?1.28:.8,H=ot?0:9;for(let F=0;F<H;F++){let z=T?F%5:F%3,U=T?F/5|0:F/3|0,k=T?-9.6+z*2.35+U*1.1:-2.75+z*1.42,q=T?-2.2-U*1.5:-1.6-U*.94,et=(I.R()-.5)*.22,ft=[Math.cos(et),Math.sin(et),0],W=[-Math.sin(et),Math.cos(et),0],ct=-3+F*.02;I.panel([k,q,ct],ft,W,D,O,w.paper,{lw:2.6,win:1});let rt=(ht,mt)=>[k+ft[0]*ht*D+W[0]*mt*O,q+ft[1]*ht*D+W[1]*mt*O,ct+.05];I.line([rt(-.36,.24),rt(.1,.25)],5);for(let ht=0;ht<3;ht++)I.line([rt(-.36,.02-ht*.17),rt(.36-(ht===2?.3:0),.03-ht*.17)],1.7);ot||I.line([rt(.14,-.24),rt(.24,-.38),rt(.46,-.04)],4.4),I.line([rt(0,.6),rt(.02,.42)],5)}return r.srcG=new Yt,H>0&&this.addKit(I,r.srcG,this.fig,1),s.add(r.srcG),ot&&(r.archive=Cf(n,e,t,s)),this.cache[t]=r}jag(t){return(this.nz(t*.043,.31)-.5)*1.5+(this.nz(t*.23,.77)-.5)*.34+(this.nz(t*1.1,.13)-.5)*.1}update(t,e,n,s){let r=this.build(s),o=r.L,a=r.u,u=this.E,l=u.u,c=Math.floor(n*8),m=c/8;if(ot&&Pf(r.archive,e,n),ot&&r.storyVersion!==Dt.version){let nt=r.left.u.uText.value,$=r.doc.u.uText.value,J=vl(o,!0),pt=vl(o,!1);r.left.u.uText.value=r.flap.u.uText.value=r.peel.u.uText.value=J,r.doc.u.uText.value=pt,nt.dispose(),$.dispose(),r.storyVersion=Dt.version}this.on!==r&&(this.on&&this.scene.remove(this.on.g),this.scene.add(r.g),this.on=r),l.uRise.value=1,l.uPaint.value=1,l.uNight.value=1,l.uHatch.value=1,l.uShadowOn.value=0,l.uDraw.value=1,l.uDrawn.value=1,l.uHullShow.value=1,l.uHullBack.value=.03,l.uFlood.value=1;let h=it(e,qe.burn-.012,qe.burn+.008)*(1-it(e,.945,.99)),f=1+c%3*.03;if(l.uLamp.value[0].set(r.mouth[0],r.mouth[1]+.8,3.4,(ot?2.55:4.6+3*h)*f),l.uLamp.value[1].set(-1.5,7,6,ot?8.2:11),l.uLamp.value[2].w=l.uLamp.value[3].w=0,ot){let[nt,$,J]=r.archive.lamp;l.uLamp.value[2].set(nt,$-.38,J+1.2,5.5);let[pt,Et,B]=r.archive.desk;l.uLamp.value[3].set(pt,Et+2.1,B+1.15,4.7),l.uLamp.value[1].set(-.5,6.4,4.8,6.9);let tt=this.inspector,lt=s==="wide",dt=Dt.sources.length?it(e,.23,.34)*(1-it(e,.5,.58)):0;tt.root.position.set(pt+(lt?1.62:.95),-4.1,B+1),tt.root.rotation.set(0,-2.31,0),tt.root.scale.setScalar(lt?.99:.8);let vt=Math.sin(n*1.15)*.035;tt.pose({L:[-.28,.84,.39],R:[.22,.8+.28*dt,.42+.06*dt],turn:.06+.06*Math.sin(n*.55),nod:.21+.19*dt+.045*Math.sin(n*.9),cock:.06*dt,lean:.11+.09*dt,tilt:vt,fl:[-.2,.025,.07],fr:[.21,.03,.1]}),tt.root.updateMatrixWorld(!0);let Mt=tt.hR.getWorldPosition(new X),[Ut,ut,Wt]=r.archive.loupeRest;r.archive.loupe.position.set(j(Ut,Mt.x,dt),j(ut,Mt.y,dt),j(Wt,Mt.z,dt)),r.archive.loupe.rotation.set(j(-Math.PI/2,-.48,dt),-2.28*dt,j(-.2,-.22,dt)),r.archive.loupe.scale.setScalar(lt?.7:.58)}let g=Rt(e,ot?.155:.13,ot?.32:.31);a.uTearY.value=j(o.y1+.2,o.y0-4.2,g*g*.35+g*.65),a.uGap.value=ot?s==="wide"?1.42:1.02:s==="wide"?2.1:j(1.35,.55,it(e,.52,.64));let x=Rt(e,ot?.235:.19,ot?.39:.4);r.peel.u.uPeel.value=x,r.peel.visible=x<1,r.srcG.visible=e>(ot?.48:.66),a.uPrint.value=Rt(e,.004,.05);let p=ot?.602:qe.hit,d=this.N,_=ot?Math.min(d,xl()):d,b=ot?Dt.factCount>0?xl()/Dt.factCount:0:1,y=j(o.sy[0],o.sy[1],b),E=Rt(e,.36,ot?.57:.62)*_,S=Math.floor(E),v=E-S,M=nt=>j(o.sy[0],y,ot?(nt+.5)/Math.max(1,_):nt/Math.max(1,_-1)),L=E<=0?30:j(o.sy[0]+1.2,y-.3,Vt(E/Math.max(1,_)));a.uSewY.value=L-.3;let R=nt=>{let $=Vt((nt-a.uTearY.value)/3.4);return $*$*(3-2*$)},A=nt=>{let $=Vt((nt-a.uSewY.value)/1.3),J=$*$*(3-2*$);return R(nt)*j(a.uGap.value,a.uSlit.value,J)},I=nt=>o.m*nt+o.c+this.jag(nt),T=this.tg.attributes.iA.array,D=this.tg.attributes.iB.array,O=this.tg.attributes.iP.array,H=(nt,$,J)=>{T.set($,nt*3),D.set(J,nt*3);let pt=Math.max(.001,Math.hypot($[0]-J[0],$[1]-J[1],$[2]-J[2]));O[nt*4]=0,O[nt*4+1]=pt,O[nt*4+2]=pt},F=[0,0,-400],z=ot?s==="wide"?.32:.24:s==="wide"?.52:.33;for(let nt=0;nt<d;nt++){let $=M(nt);if(nt>=S){H(nt,F,F);continue}let J=I($),pt=A($)/2,Et=.22+.75*(pt/a.uGap.value),B=nt%2?.13:-.1;H(nt,[J-pt-z,$+B,Et],[J+pt+z,$-B,Et])}let U=Vt(L-.2,o.sy[1]-.5,ot?o.sy[0]+.7:7.4),k=it(e,.3,.38),q=s==="wide"?it(e,.9,.97):0,et=it(e,ot?.565:.63,ot?.596:.72)*(1-q),ft=q>0?j(11,s==="wide"?-1.75:-1.95,Rn(q,.6)):j(U+6*(1-k),11,et),W=q>0?s==="wide"?3.7:1:I(Vt(ft,-3,7))+(s==="wide"?.1:0)+Math.sin(m*1.7)*.06,ct=S%2?1:-1,rt=ct*j(-1,1,Vt(v*1.6));this.sew.position.set(W,ft-.55*o.fig,1.55),this.sew.scale.setScalar(o.fig),this.sew.rotation.z=Math.sin(m*2.1)*.05,this.sew.visible=this.needle.visible=_>0&&k>0&&et<1;let ht=rt*.42;this.fig.root.position.set(0,-.44,0),this.fig.pose({L:[ht-.3,.86,.48],R:[ht+.26,.98,.46],elbow:.12,fl:[-.2,.1,.42],fr:[.2,.1+.05*Math.sin(m*6),.42],flr:-.3,frr:-.3,turn:rt*.35,nod:.12,tilt:-rt*.06,hop:0}),this.needle.position.set(W+ht*o.fig,ft+(-.55+.5)*o.fig,2.12),this.needle.rotation.set(.1,0,-1.35*1+rt*.22+Math.PI*(ct<0?1:0)*0),this.needle.scale.setScalar(o.fig*.82),ot&&(this.sew.visible=!1,this.needle.visible=!1);let mt=d;H(mt,[W-.42*o.fig,ft-.55*o.fig,1.55],[W-.1,ft+9,1.4]),H(mt+1,[W+.42*o.fig,ft-.55*o.fig,1.55],[W+.1,ft+9,1.4]);let Lt=Math.max(0,S-1),pe=M(Lt),Pt=[I(pe)+(Lt%2?-1:1)*0+A(pe)/2+z,pe-(Lt%2?.13:-.1),.3],Qt=[W+(ht-.75)*o.fig,ft-.1,2.1],ae=Pt;for(let nt=1;nt<=10;nt++){let $=nt/10,J=[j(Pt[0],Qt[0],$),j(Pt[1],Qt[1],$)-Math.sin($*Math.PI)*.55,j(Pt[2],Qt[2],$)];S>0&&this.sew.visible&&et<.02&&!q?H(mt+1+nt,ae,J):H(mt+1+nt,F,F),ae=J}(!this.sew.visible||_===0)&&(H(mt,F,F),H(mt+1,F,F)),H(mt+12,F,F),H(mt+13,F,F);for(let nt of["iA","iB","iP"])this.tg.attributes[nt].needsUpdate=!0;let[qt,Fe]=o.stamp,se=o.stamp[2]/2.6,Ye=Rt(e,ot?.565:.632,p),le=Rn(Rt(e,p+.008,p+.028),1.2),Ge=Rt(e,p+(ot?.038:.062),p+(ot?.064:.1)),_e=e>=p,cn=!ot||_>0;a.uStamp.value=cn&&_e?1:0;let un=Math.pow(Ye,3.2),xn=s==="wide";this.stamp.visible=cn&&Ye>0&&(ot||Ge<1);let V=xn?4.6:2.6,An=_e?qt-le*(xn?1.5:.72)*se-Ge*V*1.4:qt-(1-Ye)*V,Ee=_e?Fe+le*.35*se+Math.sin(Ge*2.4)*1.2-Ge*Ge*4.5:Fe-(1-Ye)*2.4+Math.sin(Ye*Math.PI)*3.4,Te=_e?.3+le*1.7*se+Ge*2:.3+(1-un)*4.2*se,xt=_e?le*.3:(1-un)*.8,ye=_e&&le<.4?1-le*2.5:0;if(this.stamp.position.set(An,Ee,Te),this.stamp.rotation.set(Math.PI/2-xt,0,.16*(1-(_e?Ge:1-un)),"ZXY"),this.stamp.scale.set(se,se*(1-.16*ye),se),ot){let[nt,$,J]=r.archive.desk,pt=1-Ye;this.stamp.position.set(nt-.26,$+.19+.193*se+(_e?.14*le*(1-Ge):.46*pt),J-.25),this.stamp.rotation.set(0,0,.07*pt),this.boss.root.visible=!1}let Ft=_e?.25*Math.sin(m*11)*(1-ye):0,Ot=this.boss;Ot.root.position.set(0,1.55,-.3+.1*ye),Ot.root.rotation.set(-1.18+.38*ye-xt*.4,0,0),Ot.root.scale.setScalar(1.5),Ot.pose({L:[-.24,.92,.62],R:[.24,.92,.62],elbow:.34,ez:.1,fl:[-.24,-.05+Ft,-.55-.2*ye],fr:[.24,.1-Ft,-.4-.3*ye],flr:1,frr:.8,hop:0,nod:-.55+.3*ye,turn:.75,sq:.22*ye});let N=Rt(e,qe.fall,qe.burn),C=N*N;a.uFlap.value=it(e,qe.fall-.04,qe.fall-.005);let Y=a.uPivot.value;r.flap.u.uFall.value.set(-C*2.3-.1*it(e,qe.fall-.04,qe.fall),(r.mouth[0]-Y.x)*(1-(1-N)*(1-N)),Math.sin(N*Math.PI)*1.1+(r.mouth[1]-Y.y)*C,e>qe.fall-.04?Math.max(1e-4,N):-99),r.flap.u.uBurn.value=Rt(e,qe.burn-.02,qe.burn+.012),r.flap.visible=!ot&&e<qe.burn+.012,r.flap.renderOrder=N>0?11:3;let at=ot?0:it(e,qe.burn-.012,qe.burn+.008)*(1-it(e,.945,.99));r.fire.forEach((nt,$)=>{nt.visible=$===c%3,nt.scale.set(1+at*.7,.95+at*1.9,1)});let st=o.cam(e);if(!ot&&s==="tall"){let nt=Math.max(0,t.aspect-.46)*it(e,.2,.34);st[1]+=nt*.6,st[3]*=1+nt*1.25}r.puff.forEach((nt,$)=>{let J=(m*.16+$/4)%1;nt.position.set(r.chim[0]+J*J*.9*o.stove[1],r.chim[1]+J*1.5*o.stove[1],r.chim[2]),nt.scale.setScalar(o.stove[1]*(.18+J*.5+at*.35)*(1-it(J,.7,1))+.001)}),tn(t,st,.6,n),t.near=1,t.far=80;let gt=!ot&&_e?Math.max(0,1-(e-p)/.03):0;gt>0&&(t.position.x+=Math.sin(e*4e3)*.16*gt,t.position.y+=Math.cos(e*5300)*.14*gt,t.updateMatrixWorld()),t.updateProjectionMatrix(),this.scene.updateMatrixWorld(!0)}};var Qr=356e3,Df=2965,nn={on:[.03,.2],off:[.31,.5],push:[.5,.885],drop:.895,hit:.93},nv={tall:{X:150,z0:120,z1:-520,far:[0,6,-150],d0:640,d1:560,pitch:[21,21,9],yaw:[15,11,-13],fov:42,end:5.6},wide:{X:300,z0:100,z1:-300,far:[0,14,-80],d0:470,d1:410,pitch:[20,20,7],yaw:[15,11,-17],fov:42,end:4.3}},yl=[2.9,.95,3.1],Nf=12.4,Ff=`precision highp float; uniform vec3 uInk,uPaper; uniform float uPx,uFrame; uniform vec2 uRes; ${Vn}
vec3 grain(vec3 c){ vec2 g=gl_FragCoord.xy/uPx; return c*(1.-(texture2D(uNoise,g/300.).b-.5)*.11-(texture2D(uNoise,g/900.).r-.5)*.07); }`,iv=`uniform float uSink; attribute vec4 iA; attribute vec4 iB; varying vec3 vP,vN; varying vec2 vU,vS; varying float vT,vD;
void main(){ vec3 s=vec3(iA.z,iB.x,iA.w); vec3 p=vec3(position.x*s.x,position.y*s.y,position.z*s.z);
 vN=normal; vS=abs(normal.x)>.5?vec2(s.z,s.y):abs(normal.y)>.5?vec2(s.x,s.z):vec2(s.x,s.y); vU=uv*vS; vT=iB.y; vec4 v=viewMatrix*vec4(p.x+iA.x,p.y,p.z+iA.y,1.); vD=-v.z; vP=p; gl_Position=projectionMatrix*v; }`,sv=`${Ff} uniform float uFar; varying vec3 vP,vN; varying vec2 vU,vS; varying float vT,vD;
uniform vec3 uA,uB,uC2,uH;
void main(){ vec3 c = vN.y>.5 ? uC2 : vN.z>.5 ? uA : uB; c*=.86+vT*.28;
 vec2 fw=max(fwidth(vU),vec2(1e-5)), e=min(vU,vS-vU)/fw; float wob=texture2D(uNoise,vU*.09+vT+uFrame*.13).r; float px=min(vS.x/fw.x,vS.y/fw.y);
 float lw=uPx*(.5+1.5*smoothstep(10.,90.,px))*(.55+wob); float ed=1.-smoothstep(lw-.6,lw+.6,min(e.x,e.y));
 float h=abs(fract((gl_FragCoord.x*.62+gl_FragCoord.y*.78)/(uPx*6.5)+wob*.25)-.5)*2.; float ht=(1.-smoothstep(.22,.36,h))*step(.5,-vN.z*0.+vN.x)*smoothstep(14.,40.,px);
 c=mix(c,uInk,max(ed*smoothstep(3.,14.,px),ht*.75));
 float f=floor(clamp((vD-uFar*.55)/(uFar*.9),0.,1.)*5.)/5.; c=mix(c,uH,f*.72);
 gl_FragColor=vec4(grain(c),1.); }`,rv=`uniform float uOn,uOff,uFar,uPx,uBigW; uniform vec2 uRes; uniform vec4 uExt; attribute float iS; attribute float iK; varying float vLit,vK,vR,vPz;
void main(){ vec4 iW=vec4(position,iS); vec4 v=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v; float pz=projectionMatrix[1][1]*uRes.y*.5/gl_Position.w; float s=iW.w;
 float r=length(iW.xz)/uExt.x+(s-.5)*.16; float on=step(r,uOn*1.25-.08);
 float q=(iW.x*uExt.y+iW.z*uExt.z)+uExt.w+(fract(s*7.31)-.5)*.10; float off=(1.-iK)*step(q,uOff*1.24-.10);
 vLit=on*(1.-off); vK=iK*uOff; vR=fract(s*13.7);
 float sz=pz*.86; float mn=mix(1.15,max(2.4,uBigW*uPx),iK*smoothstep(.0,.6,uOff)); vPz=max(sz,mn); gl_PointSize=vPz*(1.+iK*uOff*.12); gl_Position.z-=.0006*gl_Position.w;
 if(vLit<.5&&sz<2.2) gl_Position=vec4(2.,2.,2.,1.); }`,ov=`${Ff} uniform vec3 uL,uDk; varying float vLit,vK,vR,vPz;
void main(){ vec2 q=gl_PointCoord-.5; if(vPz>3.&&abs(q.x)>.31) discard; if(vPz>14.){ float g=min(abs(q.x),abs(q.y)); if(g*vPz<uPx*.7) { gl_FragColor=vec4(uInk,1.); return; } if((.31-abs(q.x))*vPz<uPx*1.2||(.5-abs(q.y))*vPz<uPx*1.2){ gl_FragColor=vec4(uInk,1.); return; } }
 vec3 c=vLit>.5?uL*(.90+.12*vR):uDk; gl_FragColor=vec4(c,1.); }`;function av(i){let t=Ie(20261007),e=[],{X:n,z0:s,z1:r}=i;for(let p=s;p>r;p-=Nf)for(let d=-n;d<=n;d+=Nf){let _=d+(t()-.5)*2.6,b=p+(t()-.5)*2.6,y=6.6+t()*3.2,E=6.4+t()*3;if(Math.max(Math.abs(_)/n,b>0?b/s:b/r)>.8+t()*.24||Math.abs(_-1)<14&&b>-9&&b<26)continue;let v=Math.exp(-(_*_)/(n*n*.3)-Math.pow((b+(s-r)*.3)/((s-r)*.26),2)),M=7+t()*9+v*(10+46*Math.pow(t(),1.7));b>0&&Math.abs(_)<60&&(M=Math.min(M,4.5+t()*3+b*.05)),e.push([_,b,y,E,M,t()])}let o=(p,d)=>{let _=p[4]*d,b=Math.max(1,Math.floor((_-1.4)/1.42));return[Math.max(1,Math.floor((p[2]-.5)/.86)),Math.max(1,Math.floor((p[3]-.5)/.86)),b,_]},a=p=>e.reduce((d,_)=>{let[b,y,E]=o(_,p);return d+(b+y)*E},0),u=.2,l=8;for(let p=0;p<40;p++){let d=(u+l)/2;a(d)>=Qr?l=d:u=d}let c=a(l),m=Qr,h=0,f=Df,g=new Float32Array(Qr*4),x=new Uint8Array(Qr);for(let p of e){let[d,_,b,y]=o(p,l);p[4]=y;for(let E=0;E<2;E++){let S=E?_:d,v=E?p[3]:p[2];for(let M=0;M<S;M++)for(let L=0;L<b;L++){if(t()*c-->=m)continue;m--;let R=(M+.5)/S*(v-.5)-(v-.5)/2,A=1.3+L*1.42;g[h*4]=E?p[0]+p[2]/2+.04:p[0]+R,g[h*4+1]=A,g[h*4+2]=E?p[1]-R:p[1]+p[3]/2+.04,g[h*4+3]=t(),x[h]=t()*(Qr-h)<f?(f--,1):0,h++}}}return{B:e,W:g,K:x,n:h,kept:Df-f}}var Ml=class extends Pn{constructor(t,e){super(t),this.bg=1521981,this.cache={};let n=t.decal.box,s=[1,0,0],r=[0,1,0],o=l=>({value:new X(...l)});this.cu={uFar:{value:1},uBigW:{value:2.1},uOn:{value:0},uOff:{value:0},uExt:{value:new Zt},uA:o(w.far),uB:o(w.dark),uC2:o(w.door),uH:o(w.sky2),uL:o(w.lamp),uDk:o(w.sky)},this.bm=new bn({vertexShader:iv,fragmentShader:sv,uniforms:{...t.u,...this.cu}}),this.wm=new bn({vertexShader:rv,fragmentShader:ov,uniforms:{...t.u,...this.cu}}),this.house=new Yt,this.scene.add(this.house),this.hl={uDraw:{value:1},uRise:{value:1},uLineA:{value:1}},this.hh={uHullShow:{value:1}};let a={fill:t.fill(),hull:t.hull({},this.hh),line:t.line({},this.hl)};this.put(rr(n),{to:this.house,M:a,o:3}),this.kit(171,l=>{l.quad([-700,-.02,500],[700,-.02,500],[700,-.02,-1300],[-700,-.02,-1300],w.far),l.poly([[-16,.02,14],[-9,.02,20],[6,.02,22],[17,.02,15],[18,.02,-4],[-15,.02,-5]],w.snow,{lw:3});let[c,m,h]=yl;l.jit=.015,l.box(c,0,h-.05,.22,m-.5,.22,w.woodD,{lw:3.4}),l.box(c,0,h-.05,.7,.12,.6,w.stone,{lw:3});let f=1.25,g=.95,x=.82,p=m-.5;l.box(c,p,h,f,g,x,w.roof,{lw:5,cols:{t:w.ink}}),l.box(c,p-.06,h,f+.1,.1,x+.1,w.dark,{lw:3});for(let d of[-1,1])l.box(c+d*(f/4+.16),p+g,h,f/2-.26,.1,x+.06,w.tin,{lw:4});l.box(c,p+g,h+x/2-.1,.62,.1,.24,w.tin,{lw:3}),l.box(c,p+g,h-x/2+.1,.62,.1,.24,w.tin,{lw:3}),l.panel([c,p+g*.48,h+x/2],s,r,f*.62,g*.42,w.paper,{lw:3.4,win:1,uv:n.sign,off:.03});for(let d of[-1,1])for(let _ of[.12,.88])l.ball(c+d*f*.43,p+g*_,h+x/2+.01,.036,w.trim,{seg:6,n:4});for(let d=0;d<6;d++)l.line([[c+f*.47,p+.08+d*.075+.1,h+x/2+.02],[c+f*.47-.09-d%3*.05,p+.08+d*.075,h+x/2+.02]],4.5)},{to:this.house,M:a,o:3}),this.coin=this.kit(172,l=>{l.jit=0;let c=.29;l.lathe(0,0,0,[[.001,-.04],[c,-.04],[c,.04],[.001,.04]],26,w.paper,{win:1,flip:!0,m:h=>[h[0],h[2],h[1]]}),l.panel([0,0,.045],s,r,.4,.36,w.paper,{win:1,lw:0,uv:n.coin}),l.panel([0,0,-.045],[-1,0,0],r,.4,.36,w.paper,{win:1,lw:0,uv:n.coin});let m=(h,f)=>Array.from({length:22},(g,x)=>[Math.cos(x/22*6.283)*h,Math.sin(x/22*6.283)*h,f]);for(let h of[-1,1])l.loop(m(c,.05*h),6),l.loop(m(c*.84,.07*h),2.4)},{dyn:!0,to:this.scene,o:12}),this.ring=this.kit(173,l=>{for(let c=0;c<9;c++){let m=.25+c/8*2.64;l.line([[Math.cos(m)*.52,Math.sin(m)*.4,0],[Math.cos(m)*(.7+c%2*.12),Math.sin(m)*(.56+c%2*.1),0]],6,{chalk:1})}},{dyn:!0,to:this.scene,o:14});let u=l=>c=>{c.near=l;let m=c.R,h=(x,p,d,_,b,y)=>{let E=[[-1500,p,x]],S=[];E.push([1500,p,x]);let v=1500;for(;v>-1500;){let L=_*(.5+m()),R=d*(.35+m()*.8)*(m()>.93?1.9:1);m()>.55?E.push([v,p+R,x],[v-L*.5,p+R*1.25,x],[v-L,p+R,x]):E.push([v,p+R,x],[v-L,p+R,x]),m()>.4&&S.push(v-L*.5,R),v-=L+(m()>.85?_*.6:0)}let M=E.slice(2);for(let L=0;L<M.length-1;L++)c.quad([M[L+1][0],p-4,x],[M[L][0],p-4,x],M[L],M[L+1],b,{win:1});y&&c.line(M,y)};if(c.near){[[-335,10,20,w.dark],[-385,12,21,w.far2],[-440,13,23,w.dark],[-500,14,24,w.far2]].forEach(([x,p,d,_])=>h(x,0,p,d,_,2.8));return}[[-560,15,26,w.dark],[-640,17,28,w.far2],[-730,18,32,w.far],[-830,20,36,w.door],[-930,21,40,w.roof]].forEach(([x,p,d,_],b)=>h(x,0,p,d,_,2.6-b*.3));let f=(x,p,d,_,b)=>{let y=[];for(let E=0;E<=60;E++){let S=-1900+E*63.3,v=Math.abs(Math.sin(S*d+b))*.6+Math.abs(Math.sin(S*d*2.3+b*2.1))*.3+m()*.07;y.push([S,p*(.25+v),x])}for(let E=0;E<60;E++)c.quad([y[E][0],-10,x],[y[E+1][0],-10,x],y[E+1],y[E],_,{win:1});c.line(y,2.4);for(let E=3;E<58;E+=2)if(y[E][1]>y[E+1][1])for(let S=0;S<3;S++)c.line([[y[E][0]+S*14,y[E][1]-6-S*5,x+2],[y[E][0]+26+S*16,y[E][1]-26-S*8,x+2]],2)};f(-1120,92,.0043,w.mid,.4),f(-1050,58,.0061,w.roof,2.2);let g=(x,p,d,_,b)=>{let E=[];for(let v=0;v<=9;v++){let M=v/9;E.push([x-_/2+M*_,p,d])}let S=[];for(let v=0;v<=18;v++){let M=v/18;S.push([x+_/2-M*_,p+_*.045*Math.sin(M*Math.PI)*(1+.5*Math.abs(Math.sin(v*1.9))),d])}c.poly([...E,...S],b,{win:1,lw:0}),c.line(S.slice(2,16),2.2)};[[-420,34,520],[260,26,620],[-90,52,380],[620,44,420],[-760,24,460]].forEach(([x,p,d],_)=>g(x,p,-1e3-_*22,d,_%2?w.wall2:w.wall))};this.far=this.kit(175,u(!1),{to:this.scene,o:0}),this.farW=this.kit(176,u(!0),{to:this.scene,o:0}),this.sky=this.kit(174,l=>{[[620,w.sky],[330,w.sky2],[210,w.roof],[128,w.mid],[64,w.wallR],[26,w.paper]].forEach(([c,m],h)=>{let f=[[-2400,-20,h*3],[2400,-20,h*3]];for(let g=0;g<=30;g++)f.push([2400-g*160,c*(1+l.j(0,.1)),h*3]);l.poly(f,m,{win:1,lw:0})});for(let c=0;c<12;c++){let m=20+c*15;l.line([[-900+l.R()*300,m,20],[l.j(0,200),m+l.j(0,3),20],[500+l.R()*400,m,20]],1.8)}},{to:this.scene,o:0}),this.sky.position.z=-1250,this.sky.updateMatrixWorld()}build(t){if(this.cache[t])return this.cache[t];let e=nv[t],n=av(e),s=new Yt,r=new ri,o=new qi(1,1,1).translate(0,.5,0);r.index=o.index;for(let d of["position","normal","uv"])r.setAttribute(d,o.attributes[d]);let a=n.B.length,u=new Float32Array(a*4),l=new Float32Array(a*4);n.B.forEach((d,_)=>{u.set([d[0],d[1],d[2],d[3]],_*4),l.set([d[4],d[5],0,0],_*4)}),r.setAttribute("iA",new On(u,4)),r.setAttribute("iB",new On(l,4)),r.instanceCount=a;let c=new ze,m=new Cr(n.W,4);c.setAttribute("position",new Ys(m,3,0)),c.setAttribute("iS",new Ys(m,1,3)),c.setAttribute("iK",new Le(n.K,1)),c.setDrawRange(0,n.n);let h=new zt(r,this.bm),f=new vs(c,this.wm);h.frustumCulled=f.frustumCulled=!1,h.renderOrder=1,f.renderOrder=2,s.add(h,f),this.scene.add(s);let g=Math.hypot(e.X,Math.max(e.z0,-e.z1)),x=.3/e.X,p=-.42/(e.z0-e.z1)*2*.5;return this.cache[t]={L:e,g:s,n:n.n,kept:n.kept,ext:[g,x,p,.5+(e.z0+e.z1)/2*-p]}}update(t,e,n,s,r){let o=this.build(s),{L:a}=o;this.on!==o&&(this.on&&(this.on.g.visible=!1),o.g.visible=!0,this.on=o);let u=s==="wide",l=Math.floor(n*8)/8,c=Rt(e,0,nn.push[0]),m=Rt(e,...nn.push),h=j(m,it(e,...nn.push),.55),f=m>0?Math.exp(j(Math.log(a.d1),Math.log(a.end),h)):j(a.d0,a.d1,c),g=Vt((f-a.end)/(a.d1-a.end)),x=Math.pow(Math.min(1,g),.8),p=Rt(e,nn.push[1],1),d=[0,1,2].map(T=>j(yl[T]+(T===1?u?.3:.55:0),a.far[T],x)),_=m>0?h:0,b=j(j(a.pitch[0],a.pitch[1],c),a.pitch[2],it(_,.1,1)),y=j(j(a.yaw[0],a.yaw[1],c),a.yaw[2],it(_,.1,1));this.indoor([[1.9,2.6,3.4,5.2],[yl[0],2.2,3.2,3.6]],.8),this.E.u.uPaint.value=200,this.cu.uBigW.value=u?4.3:2.8,this.farW.visible=f>30&&u,this.far.visible=f>30,this.cu.uOn.value=Rt(e,...nn.on),this.cu.uOff.value=Rt(e,...nn.off),this.cu.uFar.value=f+60,this.cu.uExt.value.set(...o.ext),this.hl.uLineA.value=1-it(f,60,170),this.hh.uHullShow.value=f<170?1:0;let E=Rt(e,nn.drop,nn.hit),[S,v,M]=yl,L=v+.55,R=r&&e>.9?.62:E;this.coin.visible=R!==E||e>nn.drop-.001&&e<nn.hit+.004,this.coin.position.set(S,j(L+(u?1.35:2.1),v+.02,R*R*.8+R*.2),M),this.coin.rotation.set(0,r?.3:(1-E)*6.283,(1-R)*.5);let A=Rt(e,nn.hit-.002,nn.hit+.028);this.ring.visible=A>0&&A<1&&!r,this.ring.position.set(S,L,M+.5),this.ring.scale.setScalar(.8+.5*A),tn(t,[...d,f-p*.5,b,y,a.fov,j(-3,0,_)],.4*Math.min(1,40/f+.2),n);let I=Math.exp(-Math.max(0,e-nn.hit)*160)*(e>=nn.hit?1:0);t.position.y+=I*.03*Math.sin(n*60),t.near=Math.max(.15,f*.02),t.far=3600,t.updateProjectionMatrix(),t.updateMatrixWorld(),this.scene.updateMatrixWorld(!0)}};var ln={b:[.17,.29,.41],engine:.5,wait:.66},lv={tall:{lx:-.62,lz:5.5,cam:de([[0,1.55,1,3.2,1.5,76,0,46,-10],[.09,.9,1.5,2,9,34,6,46,-6],[.2,.3,2.6,0,15,14,6,46,3],[.5,.1,3.1,0,15.6,9,-4,46,-2],[ln.wait,-.05,3.55,0,15.4,5,0,46,0],[1,-.05,3.6,0,15,5,0,46,0]])},wide:{lx:-2.15,lz:5,cam:de([[0,1.55,1,3.2,1.5,76,0,46,-10],[.09,.9,1.5,2,8,34,8,46,-6],[.2,-.2,2.4,0,12,12,12,44,3],[.5,-.8,2.9,0,13.4,6,-8,44,-2],[ln.wait,-1,3.1,0,14,3,0,44,0],[1,-1,3.1,0,13.6,3,0,44,0]])}},lr=2.75,Sl=class extends Pn{constructor(t){super(t);let e=t.decal.box,n=[1,0,0],s=[0,1,0];this.bg=1521981,this.hand=new X;let r=(a,u,l,c)=>{for(let m=u;m<l;m++)for(let h of c){let f=5+a.R()*2.5,g=4.4+a.R()*4.5,x=-6-m*8.6-a.R()*2,p=h*(7.2+f/2+a.R()*1.2);a.jit=.1;let d=[w.sky,w.far2,w.dark][a.R()*3|0];if(h<0&&m===u&&u>3)for(let _=0;_<9;_++)a.box(-6.6,0,-2-_*3.2,.22,1.9,.3,w.wall2,{lw:3}),a.box(-6.6,1.25,-3.6-_*3.2,.1,.3,3.2,w.wall2,{lw:3});a.box(p,0,x,f,g,7,d,{lw:2.6,lean:a.j(0,.15)}),a.prism([[p-f/2-.3,g],[p+f/2+.3,g],[p+a.j(0,.6),g+1.6+a.R()]],x-3.6,x+3.7,w.dark,{lw:2.4});for(let _=0;_<4;_++)a.R()>.35&&a.loop([0,1,2,3].map(b=>{let y=p-h*f/2-h*.03,E=1.4+_%2*2.1+(b>1?1:0),S=x-1.8+(_>>1)*2.6+(b===1||b===2?.8:0);return[y,Math.min(E,g-.3),S]}),1.6)}};this.nearL=this.kit(135,a=>r(a,3,6,[-1])),this.kit(131,a=>{a.quad([-60,0,8.6],[60,0,8.6],[60,0,-130],[-60,0,-130],w.snow),a.quad([-60,-.45,8.6],[60,-.45,8.6],[60,0,8.6],[-60,0,8.6],w.stone,{dark:.3}),a.line([[-60,0,8.6],[-6,.04,8.6],[6,0,8.6],[60,0,8.6]],3.2),a.quad([-4.4,.02,8.55],[4.4,.02,8.55],[4.4,.02,-130],[-4.4,.02,-130],w.wall2);for(let u of[-1,1]){a.line([[u*4.4,.05,8.5],[u*4.45,.05,-10],[u*4.4,.05,-40],[u*4.4,.05,-130]],3),a.line([[u*4.75,.05,8.5],[u*4.8,.05,-30],[u*4.75,.05,-130]],1.6);for(let l of[1.15,1.45])a.line([[u*l,.05,8.5],[u*l+.06,.05,0],[u*l,.05,-20],[u*l,.05,-130]],1.5)}r(a,0,11,[1]),r(a,6,11,[-1]),a.jit=.04;for(let u=0;u<8;u++){let l=-3-u*13,c=5.7;a.tube([[c,0,l],[c+.08,4,l],[c,8.4,l]],[.17,.11],w.woodD),a.box(c,7.5,l,2,.14,.14,w.woodD,{lw:2});for(let m of[-.8,0,.8]){let h=[];for(let f=0;f<=8;f++){let g=f/8;h.push([c+m,7.7-Math.sin(g*Math.PI)*.9,l+13*(1-g)-0])}a.line(h,1.6,{chalk:.6})}}a.box(8.3,0,1.4,5.6,9,6,w.wall,{lw:3.8,cols:{l:w.wallR}}),a.panel([5.45,1.75,1.7],[0,0,1],s,1.9,3.3,w.trim,{lw:3}),a.panel([5.42,1.7,1.7],[0,0,1],s,1.55,3,w.lamp,{win:1,lw:2.2}),a.box(5.2,3.9,1.6,.22,1.2,3.2,w.paper,{lw:3.2,uvL:e.sign}),a.panel([5.45,6.6,.9],[0,0,1],s,1.7,1.6,w.lamp,{win:1,lw:2.6}),a.line([[5.38,5.8,.9],[5.38,7.4,.9]],2.2),a.lathe(-5.4,0,-1.5,[[.32,0],[.3,.22],[.12,.42],[.08,5.6]],9,w.dark),a.tube([[-5.4,5.5,-1.5],[-5.1,6.1,-1.5],[-4.3,6.1,-1.5]],.07,w.dark),a.lathe(-4.2,5.5,-1.5,[[.62,0],[.5,.16],[.12,.44],[.05,.6]],12,w.roof,{rings:[[0,2.6]]}),a.ball(-4.2,5.45,-1.5,.22,w.lamp,{win:1,seg:9})}),this.kit(132,a=>{a.jit=.3,[[60,w.sky2],[40,w.door],[27,w.roof],[18,w.mid],[11,w.wallR],[5.5,w.paper]].forEach(([l,c],m)=>{let h=[[-150,-2,-140+m],[150,-2,-140+m]];for(let f=0;f<=26;f++)h.push([150-f*300/26,l*(1+a.j(0,.09)),-140+m]);a.poly(h,c,{win:1,lw:0})});for(let l=0;l<16;l++){let c=2+l*1.5;a.line([[-90+a.R()*40,c,-133],[-20+a.j(0,20),c+a.j(0,.4),-133],[60+a.R()*40,c,-133]],1.8)}let u=[];for(let l=0;l<20;l++){let c=l/20*6.283;u.push([-17+Math.cos(c)*6.5,36+Math.sin(c)*6.5,-132])}a.poly(u,w.lamp,{win:1,lw:4});for(let l=0;l<60;l++){let c=a.j(0,90),m=62+a.R()*60;a.line([[c,m,-132],[c+.5,m+.1,-132]],3,{chalk:1})}}),this.truck=new Yt,this.scene.add(this.truck),this.kit(133,a=>{a.jit=.04;let u=3.5,l=3.5,c=.95,m=2.6,h=-2.6;a.box(0,c-.28,0,u+.1,.3,5.4,w.dark,{lw:3});let f=(x,p,d)=>[x,p,d],g=u/2;a.quad(f(-g,c,h),f(-g,c,m),f(-g,c+l,m),f(-g,c+l,h),w.wall2),a.quad(f(g,c,m),f(g,c,h),f(g,c+l,h),f(g,c+l,m),w.wall2),a.quad(f(-g,c+l,m),f(g,c+l,m),f(g,c+l,h),f(-g,c+l,h),w.wallR),a.quad(f(-g,c,h+.1),f(g,c,h+.1),f(g,c+l,h+.1),f(-g,c+l,h+.1),w.far2),a.quad(f(-g,c+.02,m),f(g,c+.02,m),f(g,c+.02,h),f(-g,c+.02,h),w.woodD),a.quad(f(-g+.05,c,m),f(-g+.05,c,h),f(-g+.05,c+l,h),f(-g+.05,c+l,m),w.far),a.quad(f(g-.05,c,h),f(g-.05,c,m),f(g-.05,c+l,m),f(g-.05,c+l,h),w.far),a.quad(f(-g,c+l-.05,h),f(g,c+l-.05,h),f(g,c+l-.05,m),f(-g,c+l-.05,m),w.far2,{dark:.5});for(let x of[-1,1])a.box(x*g,c,m-.1,.3,l+.1,.3,w.paper,{lw:4.5,win:1});a.box(0,c+l-.1,m-.1,u+.3,.34,.34,w.paper,{lw:4.5}),a.line([f(-g,c+l,m),f(-g,c+l,h),f(g,c+l,h),f(g,c+l,m)],3),a.loop([f(-g+.16,c+.1,m+.01),f(g-.16,c+.1,m+.01),f(g-.16,c+l-.16,m+.01),f(-g+.16,c+l-.16,m+.01)],2),a.box(0,c+l+.2,m-.2,2.7,1,.24,w.paper,{lw:5,uvF:[e.small[0],e.small[1]+.012,e.small[2],e.small[3]-.012]});for(let x of[-1,1]){let p=x*g,d=p+x*.75,_=m+1.35,b=[f(p,c+.05,m),f(d,c+.05,_),f(d,c+l-.1,_),f(p,c+l-.1,m)];a.poly(x>0?b:[...b].reverse(),w.paper,{lw:5,win:1}),a.poly(x>0?[...b].reverse():b,w.paper,{win:1});for(let y=0;y<6;y++){let E=(M,L)=>[j(b[0][0],b[1][0],M),c+L*l,j(b[0][2],b[1][2],M)+.03],S=.08+y*.052,v=.85-y*.12;a.line([E(.97,S+v*.16),E(.97-v*.5,S+v*.07),E(.97-v,S)],7)}a.line([[j(b[0][0],b[1][0],.14),c+.3,j(b[0][2],b[1][2],.14)+.02],[j(b[0][0],b[1][0],.14),c+l-.4,j(b[0][2],b[1][2],.14)+.02]],3),a.ball(x*1.45,c-.1,m+.1,.17,w.trim,{win:.7,seg:9});for(let y of[1.55,-1.7])a.lathe(x*(g-.12),.62,y,[[.02,-.24],[.62,-.24],[.62,.24],[.02,.24]],16,w.ink,{m:E=>[E[1]*1,E[0],E[2]],rings:[[1,3],[2,3]]})}a.box(0,c-.1,-3.7,3,2.5,2.1,w.roof,{lw:3.4}),a.tube([[-1.2,c-.3,m-.2],[-1.2,c-.34,m+.35]],.11,w.tin),a.box(0,c-.42,m+.12,3.4,.22,.18,w.stone,{lw:2.6});for(let x=0;x<4;x++)for(let p=0;p<3;p++)this.bundle(a,-1.15+p*1.14,c+.02+x*.62,-1.7,1,.58)},{dyn:!0,to:this.truck}),this.b=[0,1,2].map(a=>this.kit(140+a,u=>{u.jit=.02,this.bundle(u,0,0,0,1.15,.62,!0)},{dyn:!0,to:this.scene,o:3}));let o=new ue(4);o.ball(0,0,0,.5,w.snow,{seg:10,n:7}),this.puff=Array.from({length:9},()=>this.put(o,{dyn:!0})),this.lev=new Yt,this.scene.add(this.lev),this.kit(150,a=>{a.jit=.02,a.box(0,0,0,1.9,.3,1.3,w.ink,{lw:4}),a.box(0,.3,0,1.55,1.75,.95,w.dark,{lw:5,cols:{t:w.mid}}),a.box(0,2.05,0,1.1,.75,.7,w.roof,{lw:5,cols:{t:w.mid}});for(let l of[-1,1])for(let c of[.55,1.85])a.ball(l*.66,c,.49,.06,w.trim,{seg:6,n:4});let u=[];for(let l=0;l<=12;l++){let c=.3+l/12*2.55;u.push([Math.cos(c)*1.05,2.5+Math.sin(c)*1.05,.37])}a.line(u,8);for(let l=0;l<8;l++){let c=.4+l/7*2.35;a.line([[Math.cos(c)*.9,2.5+Math.sin(c)*.9,.38],[Math.cos(c)*1.12,2.5+Math.sin(c)*1.12,.38]],5)}a.panel([0,1.18,.5],n,s,1.78,.86,w.ink,{lw:0}),a.panel([0,1.18,.53],n,s,1.72,.78,w.paper,{lw:5,win:1,uv:e.manual})},{dyn:!0,to:this.lev,o:12}),this.arm=new Yt,this.arm.position.set(0,2.5,0),this.lev.add(this.arm),this.kit(151,a=>{a.jit=0,a.tube([[0,-.1,0],[0,1.3,0],[0,lr-.2,0]],.15,w.ink,{seg:9}),a.line([[-.06,.5,.16],[-.05,1.2,.16],[-.06,1.9,.16]],5,{chalk:1}),a.ball(0,lr,0,.46,w.ink,{seg:16,n:10}),a.line([[-.24,lr+.16,.4],[-.13,lr+.28,.37],[.02,lr+.33,.33]],9,{chalk:1}),a.lathe(0,0,0,[[.001,.42],[.3,.42],[.3,.2]],12,w.paper,{win:1,flip:!0,m:u=>[u[0],u[2],u[1]]})},{dyn:!0,to:this.arm,o:12}),this.boss=this.fig("boss",2.9,0,4.4,-.5,1.15),this.runner=this.fig("runner",1.7,0,3.4,2.6,1.15)}bundle(t,e,n,s,r,o,a){let u=this.E.decal.box;t.box(e,n,s,r,o,r*.8,w.trim,{lw:2.4,uvT:a?u.news:void 0,cols:{t:w.trim}});for(let l=1;l<4;l++)t.line([[e-r/2,n+o*l/4,s+r*.405],[e+r/2,n+o*l/4+.01,s+r*.405]],1.2);if(t.line([[e,n,s+r*.42],[e+.01,n+o+.01,s+r*.41],[e,n+o+.02,s-r*.4]],3.4),a){let l=[];for(let c=0;c<10;c++){let m=c/10*6.283,h=c%2?.05:.095;l.push([e+r*.3+Math.cos(m)*h,n+o+.03,s-.1-Math.sin(m)*h])}for(let c=0;c<10;c++)t.tri([e+r*.3,n+o+.03,s-.1],l[c],l[(c+1)%10],w.HOT,{win:1,n:[0,1,0]})}}update(t,e,n,s,r,o={}){let a=lv[s],u=Math.floor(n*8)/8,l=s==="wide",c=(o.k||0)*it(e,.58,.64),m=o.auto,h=Rn(Rt(c,.03,.13),1.6),f=Math.max(0,c-.2)/.8,g=-Math.pow(f,2.1)*105,x=it(e,ln.engine,ln.engine+.03);this.indoor([[-4.2,5.2,-1.2,6.2],[4.6,2.2,2.2,4.2],[0,2.6,.2+g,2.2],[a.lx,2.4,a.lz+1.6,6]],.55);let p=x*(f>0?1.4:1),d=p*(Math.sin(n*58)*.028+Math.sin(n*37)*.014),_=0;ln.b.forEach(A=>{_+=.16*Math.exp(-Math.max(0,e-A)*70)*(e>=A?1:0)}),this.nearL.visible=!l,this.truck.position.set(d*.5,d+Math.abs(d)*.3-_+f*Math.abs(Math.sin(f*40))*.1,g),this.truck.rotation.set(-.03*Math.min(1,f*6)*(1-f),0,d*.22-_*.12),this.b.forEach((A,I)=>{let T=ln.b[I],D=Vt((e-(T-.055))/.055),O=1.55,H=I===0?0:.62*0,F=[O,.02+(2-I)*.63,3.35],z=[-1+I*1.02,.98,.9],U=Math.sin(D*Math.PI)*1.9;A.visible=!0,A.position.set(j(F[0],z[0],D)+(D>=1?this.truck.position.x:0),j(F[1],z[1],D)+U+(D>=1?this.truck.position.y:0),j(F[2],z[2],D)+(D>=1?g:0)),A.rotation.set(D*(1-D)*1.6,D*6.283*.5*(I%2?1:-1),0)}),this.puff.forEach((A,I)=>{let T=(u*.55+I/9)%1,D=f>0&&f<.5,O=x*(.25+T*(D?1.5:.8))*(1-it(T,.65,1))*(f>.62?0:1);A.visible=O>.02,A.position.set(-1.2-T*.9*(I%2?1:.4),.5+T*1.3,3+g*(D?.5:1)+T*1.2),A.scale.setScalar(O)}),this.lev.position.set(a.lx,0,a.lz),this.lev.scale.setScalar(l?1.12:1),this.arm.rotation.z=j(.34,-1.02,h)+(c>0?0:.025*Math.sin(u*3)*it(e,ln.wait,.8));let b=Math.sin(u*6),y=it(e,ln.wait-.03,ln.wait),E=this.hand.set(0,lr,0).applyAxisAngle(new X(0,0,1),this.arm.rotation.z).multiplyScalar(this.lev.scale.x).add(new X(a.lx,2.5*this.lev.scale.x,a.lz)),S=this.boss,v=this.runner,M=l?2.4:1.75;if(m&&c>0&&c<.5){let A=it(c,0,.03),I=it(c,.13,.2);S.root.position.set(j(M,E.x+.15,A),j(0,Math.max(0,E.y-2.25),A*(1-I)),j(4.4,a.lz+.35,A)),S.root.rotation.y=0,S.pose({L:[-.22,1.72,.1],R:[.22,1.72,.1],elbow:.06,nod:-.3,fl:[-.2,-.1*(1-I),-.3*(1-I)],fr:[.2,-.05*(1-I),-.4*(1-I)]})}else S.root.position.set(M,0,4.4),S.root.rotation.y=j(-2.6,-.25,y),f>.05?S.pose({L:[-.5,.55,.1],R:[.62,1.55+.16*b,.1],hop:.05*Math.abs(b),turn:-.2,nod:-.05}):S.pose({L:[-.42,.62,.28],R:[j(.45,.4,y),j(.62,.7,y),.3],nod:.02,turn:-.15+.12*Math.sin(u*.8),cock:.08*y*Math.sin(u*1.1),hop:.012*Math.abs(b),tilt:.02});let L=0;ln.b.forEach(A=>{let I=Rt(e,A-.075,A-.02);I>0&&I<1&&(L=Math.sin(I*Math.PI))}),v.root.position.set(l?3.3:2.35,0,3),v.root.rotation.y=j(-1.9,-.5,y),v.pose({L:[-.42,j(.7,1.7,L),.35],R:[.42,j(.7,1.7,L),.35],hop:.18*L,lean:-.12*L,turn:y*.2,nod:-.1*L});let R=a.cam(e);R[1]-=l?0:Math.max(0,t.aspect-.47)*5.5,tn(t,R,1,n),f>0&&f<.2&&(t.position.x+=Math.sin(n*70)*.05),t.near=.2,t.far=170,t.updateProjectionMatrix(),t.updateMatrixWorld(),this.scene.updateMatrixWorld(!0)}};var bu={fold:.33,gulp:.17,stitch:.11,tear:.6,rush:2.1,press:.36,lever:.2},Uf=23,cv=i=>.36+.26*(i+1)/Uf,Of=[[0,ai,"fold",null,.8],[0,.595,"ink",null,1],[0,.822,"lamp-on",null,.9],[1,.105,"gulp",0,.8],[1,.2,"slip",null,.6],[1,.28,"slip",null,.8],[1,.36,"slip",null,.7],[1,Cn-.035,"slip",0,1.6],[1,Cn+.01,"slip",2,1.3],[1,.63,"slip",null,.6],[1,.7,"slip",null,.7],[1,.985,"rush",null,1],[2,.035,"slip",null,1],[2,.13,"slip",null,.6],[2,ve.slam,"sieve",0,1.3],...[.224,.23,.236,.243,.25].map(i=>[2,i,"slip",null,1.1]),...[.275,.287,.3,.315].map(i=>[2,i,"fall",null,.9]),[2,ve.hero+.012,"pass",0,1],...[[.417,.46],[.602,.65]].flatMap(([i,t],e)=>[[2,i,"sieve",e+1,1],[2,t+.012,"pass",e+1,.9],...[.02,.04,.06].slice(0,3-e).map(n=>[2,t+n,"fall",null,.65])]),[2,ve.lamp,"lamp-on",null,1],[2,.9,"slip",null,1],[3,.29,"tear",null,1],...Array.from({length:Uf},(i,t)=>[3,cv(t),"stitch",t,.8]),[3,qe.hit,"stamp",null,.5],[3,qe.burn-.012,"burn",null,1],...bi.map(([i,t],e)=>[4,i,t?"shouter":"scholar",null,.35+.0125*e]),[4,.155,"crumple",null,.35],[4,.27,"crumple",null,.35],[4,.385,"crumple",null,.35],...pl.map(([i])=>[4,i+.012,"toss",null,.28]),[4,Oe.hmm,"hmm",null,1],[4,.668,"slip",null,.6],[4,.76,"merge",null,1],[8,.67,"draw",0,.7],[8,.8,"draw",1,.6],[7,nn.hit,"coin",null,1],...ln.b.map(i=>[6,i,"bundle",null,1]),[5,ne.same+.004,"slip",null,.7],[5,ne.spit,"spit",null,1.1],[5,ne.done,"slip",null,.6],[5,.93,"slip",null,.8]].map((i,t)=>({id:t,s:i[0],p:i[1],k:i[2],i:i[3],g:i[4],last:-9,armed:!0})),uv=[[.02,0],[.14,1],[.23,0],[.35,1],[.43,2],[.5,1],[.58,2],[.64,2],[.71,1],[.78,2],[.84,2],[.9,2]].map(([i,t])=>({d:i,i:t,last:-9})),hv=[...new Set(["press","engine","horn","lever","press-loop","draw","night","fire",...Of.map(i=>i.k)])],bl=class{constructor(t){this.sink=t,this.prev=null,this.kind={},this.idle=2}hit(t,e,n,s){s-(this.kind[t]??-9)<.06||(this.kind[t]=s,this.sink.shot(t,e,n*Math.pow(10,(Math.random()*3-1.5)/20),1+(Math.random()*.06-.03),s))}now(t,e,n){this.hit(t,null,e,n)}pull(t,e){this.pulled=e,setTimeout(()=>this.hit("lever",null,.6,e),0),this.away=e}first(t,e){this.sink.duck(t.black,e);let n=t.slam;n<-bu.press-.05&&(this.arm=!0),this.arm&&n>=-bu.press&&n<.1&&(this.arm=!1,this.sink.shot("press",0,1,1,e,!0))}update(t,e){let n=this.prev;this.prev={p:[...t.p],d:t.d,t:e};let s=t.on<=1?(.22+.78*it(t.p[0],.5,.8))*(1-.75*it(t.p[1],.86,1)):t.on===6?.5:t.on>=7?0:.16,r=t.p[5],o=t.p[4],a=t.on===4&&(o>Oe.hush&&o<Oe.hmm+.01||o>.93);this.sink.loop("night",a||t.on===5&&r<ne.slam?0:s,e,t.on>1&&t.on<6||t.p[1]>.9),this.sink.loop("fire",t.on===3?.3*it(t.p[3],.08,.3)+.25*it(t.p[3],.6,.78)+.45*it(t.p[3],qe.burn-.02,qe.burn+.01)*(1-it(t.p[3],.94,1)):0,e);let u=t.p[5];this.sink.loop("press-loop",t.on===5&&t.slam>wi.ring?.72*it(t.slam,wi.ring,wi.ring+.5)*(1-.55*it(u,ne.same-.02,ne.same))*(1+.9*it(u,ne.again-.02,ne.again))*(1-it(u,.9,.98)):0,e);let l=this.away?Vt((e-this.away-1)/4):0;if(this.sink.loop("engine",t.on===6?.8*it(t.p[6],ln.engine,ln.engine+.04)*(1-l):0,e),this.first(t,e),!n)return;let c=Math.max(.001,e-n.t);for(let m of uv)t.on===0&&n.d<m.d&&t.d>=m.d&&t.d-n.d<.2&&e-m.last>1.5&&(m.last=e,this.hit("draw",m.i,.8,e));for(let m of Of){let h=n.p[m.s],f=t.p[m.s],g=(f-h)/c;if(f<m.p-.02&&(m.armed=!0),g<=0||f-h>.12){f>=m.p&&(m.armed=!1);continue}m.armed&&f+Math.min(g,.6)*(bu[m.k]||0)>=m.p&&(m.armed=!1,f<=m.p+.05&&e-m.last>1.5&&(m.last=e,this.hit(m.k,m.i,m.g,e)))}t.on===1&&t.p[1]>.22&&t.p[1]<.78&&(this.idle-=c,this.idle<0&&(this.idle=1.6+Math.random()*2.2,this.hit(Math.random()<.72?"slip":"gulp",null,.45,e)))}};function dv(i){let t=i.createGain(),e=i.createGain(),n=i.createDynamicsCompressor(),s=i.createGain(),r=i.createGain();return n.threshold.value=-12,n.ratio.value=12,n.attack.value=.002,n.release.value=.16,s.gain.value=.76,r.gain.value=1.08,e.connect(n).connect(s).connect(t),r.connect(t),t.connect(i.destination),{out:t,duck:e,top:r}}var wl=class{constructor(){this.buf={},this.loops={},this.lastI={}}async start(t="sound/"){let e=window.AudioContext||window.webkitAudioContext;this.c=new e,this.c.resume();{let n=dv(this.c);this.out=n.out,this.duckN=n.duck,this.top=n.top}this.out.gain.value=0,this.ix=await(await fetch(t+"index.json")).json(),await Promise.all(hv.map(async n=>{this.buf[n]=await Promise.all(this.ix[n].files.map(async s=>{let r=await(await fetch(t+s)).arrayBuffer();return new Promise((o,a)=>this.c.decodeAudioData(r,o,a))}))})),this.ready=!0}set(t){this.c&&(this.c.resume(),this.out.gain.setTargetAtTime(t?1:0,this.c.currentTime,.12),this.on=t,t||setTimeout(()=>{this.on||this.c.suspend()},700))}duck(t,e){!this.c||t===this.dk||(this.dk=t,this.duckN?.gain.setTargetAtTime(t?0:1,this.c.currentTime,t?.025:.01))}shot(t,e,n,s,r,o){if(!this.ready||!this.on)return;let a=this.buf[t];if(e==null){do e=Math.random()*a.length|0;while(a.length>1&&e===this.lastI[t]);this.lastI[t]=e}let u=this.c.createBufferSource(),l=this.c.createGain();u.buffer=a[e%a.length],u.playbackRate.value=s,l.gain.value=n,u.connect(l).connect(o?this.top:this.duckN),u.start()}loop(t,e,n,s){if(!this.ready||!this.on)return;let r=this.loops[t];if(!r){if(e<=0)return;let o=this.c.createBufferSource(),a=this.c.createGain(),u=this.c.createBiquadFilter();u.type="lowpass",u.frequency.value=18e3,o.buffer=this.buf[t][0],o.loop=!0,o.loopStart=this.ix[t].loopStart,o.loopEnd=this.ix[t].loopEnd,a.gain.value=0,o.connect(u).connect(a).connect(top?this.top:this.duckN);let l=o.loopEnd-o.loopStart;o.start(0,o.loopStart+(t==="press-loop"?n%l:0)),r=this.loops[t]={v:a,f:u,s:o,skew:n-this.c.currentTime}}if(t==="press-loop"&&Math.abs(n-this.c.currentTime-r.skew)>.06){r.s.stop(),r.v.disconnect(),delete this.loops[t];return}r.v.gain.setTargetAtTime(e,this.c.currentTime,.5),r.f.frequency.setTargetAtTime(s?700:18e3,this.c.currentTime,.4)}};var wu="https://github.com/shangshang21/hotdesk",kf=`<div class="spread"><div class="next" aria-hidden="true"></div><article class="sheet">
<header><b>\u62A5\u9986</b><span>2026 \u5E74 10 \u6708</span></header>
<div class="fig" aria-hidden="true"></div>
<h2><span>\u660E\u665A</span><span>\u8FD8\u5F00\u95E8\u3002</span></h2>
<ul>
<li><a href="${wu}"><b>\u6E90\u7801</b><span>\u6574\u5EA7\u62A5\u9986\u90FD\u5728 GitHub \u4E0A\u3002</span></a></li>
<li><a href="${wu}#%E5%90%AF%E5%8A%A8%E4%B8%8E%E5%81%9C%E6%AD%A2"><b>\u600E\u4E48\u8DD1</b><span>\u88C5\u597D Node.js 24\uFF0C\u4F9D\u6B21\u6572\uFF1A<code>npm ci</code><code>npm run setup:agents</code><code>npm start</code></span></a></li>
<li><a href="${wu}/tree/main/examples/production-case-2026-10-marriage"><b>\u771F\u5B9E\u6848\u4F8B</b><span>9 \u4E2A\u6765\u6E90\u300123 \u6761\u4E8B\u5B9E\u3001\u4E09\u4E2A\u5E73\u53F0\u7684\u6210\u7A3F\uFF0C\u90FD\u5728\u91CC\u5934\u3002</span></a></li>
</ul></article></div>`;function fv(i){let t=(e,n)=>(e===0||e===.9||e===-2)&&n>-5.4&&n<6;i.lines=i.lines.filter(e=>e.pts.every(n=>t(e.zb,n[0])&&!(n[1]<.08&&Math.abs(n[2])>1.3)));for(let e of[i.flat,i.round]){let n={p:[],n:[],c:[],k:[],u:[]},s=e.p.length/3;for(let r=0;r<s;r+=3){let o=!0;for(let a=r;a<r+3;a++)o&&=t(e.k[a*4+1],e.p[a*3])&&!(e.p[a*3+1]<.04&&e.p[a*3+2]>1.3);o&&(n.p.push(...e.p.slice(r*3,r*3+9)),n.n.push(...e.n.slice(r*3,r*3+9)),n.c.push(...e.c.slice(r*3,r*3+9)),n.k.push(...e.k.slice(r*4,r*4+12)),n.u.push(...e.u.slice(r*2,r*2+6)))}Object.assign(e,n)}return i.line([[-4.4,.02,.3],[-1,0,.3],[2,.03,.3],[5,0,.3]],3.6),i}var Hf=42,Bf=Math.tan(Hf*Math.PI/360),zf=[-.35,-3.25],El=class extends Pn{constructor(t){super(t),this.bg=1058346;let e=t.decal.box,n={uRise:{value:1}},s={uDraw:{value:1},uLineA:{value:1},uNight:{value:1},...n};this.flat={fill:t.fill(),hull:t.hull(),line:t.line({},{uDraw:{value:1},uRise:{value:0}})},this.put(fv(rr(e)),{to:this.scene,M:this.flat,o:4});let r={defines:{DYN:1}},o={uObj:{value:new Xt}};this.up={fill:t.fill(r,{...n,...o,uPaint:{value:9}}),hull:t.hull(r,{...n,...o}),line:t.line(r,{...s,...o})},this.pen={uDraw:{value:0},uLineA:{value:1},uNight:{value:1},...n},this.penM=t.line({},this.pen),this.key=""}lay(t,e){let n=this.el||=document.querySelector(".spread"),s=k=>{let q=n.querySelector(k),et=0,ft=0,W=q.offsetWidth,ct=q.offsetHeight;for(;q&&q!==n;)et+=q.offsetLeft,ft+=q.offsetTop,q=q.offsetParent;return{x:et,y:ft,w:W,h:ct}},r=s(".fig"),o=s(".sheet"),a=s(".next"),u=[t,e,r.x,r.y,r.w,r.h,o.w,o.h,a.w,a.h].join();if(u===this.key)return;this.key=u;let l=Math.min(r.h/13,r.w/9.6),c=r.x+r.w/2-.3*l,m=r.y+r.h/2+6*l,h=(k,q)=>[(k-c)/l,(q-m)/l];this.u=l,this.W=h,this.T=h(t/2,e/2),this.D=e/l/2/Bf,this.g&&(this.scene.remove(this.g),this.g.traverse(k=>k.geometry?.dispose()));let f=this.g=new Yt;this.scene.add(f);let g=new ue(181);g.jit=0;let x=()=>(g.R()-.5)*5,p=h(o.x+x(),o.y+x()),d=h(o.x+o.w+x(),o.y-4+x()),_=h(o.x+o.w+x(),o.y+o.h+x()),b=h(o.x+x(),o.y+o.h+x()),y=([k,q],et=-.6)=>[k,et,q];for(let[k,q]of[[14,w.wallR],[7,w.wall2]]){let et=k/l,ft=[y([p[0]+et*.6,p[1]+et],-1.2),y([b[0]+et*.5,b[1]+et],-1.2),y([_[0]+et,_[1]+et*.9],-1.2),y([d[0]+et,d[1]+et*.7],-1.2)];g.poly(ft,q,{win:1,lw:3})}g.poly([y(p),y(b),y(_),y(d)],w.paper,{win:1,lw:5});let E=t/e>.82,S=E?h(o.x+o.w,o.y+o.h-Math.min(70,o.h*.16)):h(o.x+o.w-34,o.y),v=1/l,M=[[-26,-7],[24,-13],[27,6],[-23,12]].map(([k,q])=>y([S[0]+k*v,S[1]+q*v],.4));g.poly([...M].reverse(),w.HOT,{win:1,lw:3});for(let k of[-12,-3,6])g.line([y([S[0]+k*v,S[1]-5*v],.5),y([S[0]+(k+4)*v,S[1]+5*v],.5)],2.6);this.pp=this.put(g,{to:f,M:this.up,o:1});let L=[],R=Math.min(a.w/11,a.h/10.5),A=a.x+a.w/2,I=a.y+a.h-.6*R,T=(k,q)=>y(h(A+k*R,I-q*R),.3),D=(k,q=8)=>L.push({pts:k,w:q,delay:0,zb:0,chalk:1,rank:0}),O=(k,q,et)=>{let ft=Math.max(1,Math.round(Math.hypot(q[0]-k[0],q[1]-k[1])/1.05));for(let W=0;W<ft;W++){let ct=rt=>T(j(k[0],q[0],rt)+(g.R()-.5)*.12,j(k[1],q[1],rt)+(g.R()-.5)*.12);D([ct(W/ft),ct((W+.3)/ft),ct((W+.62)/ft)],et)}},H=T(-5.2,0),F=y([S[0]+22*v,S[1]],.3),z=E?[j(F[0],H[0],.5),.3,j(F[2],H[2],.5)+14*v]:[F[0]+3*v,.3,j(F[2],T(5,0)[2],.5)];D(E?[F,z,H,T(-2,-.1),T(2,.1),T(5.2,0)]:[F,z,T(5,0),T(2,.1),T(-2,-.1),T(-5.2,0)],9),O([-3.4,.1],[-3.4,5.2],7.5),O([-4.1,5],[0,8.8],8.2),O([0,8.8],[4.1,5],8.2),O([3.4,5.2],[3.4,.1],7.5),O([-3.4,5.1],[3.4,5.1],5.1),O([.6,.1],[.6,2.7],6),O([.6,2.7],[2.3,2.7],6),O([2.3,2.7],[2.3,.1],6),O([-2.5,1.2],[-2.5,3.1],5.1),O([-2.5,3.1],[-.6,3.1],5.1),O([-.6,3.1],[-.6,1.2],5.1),O([-.6,1.2],[-2.5,1.2],5.1),O([1.4,7.6],[1.4,9.6],6),O([1.4,9.6],[2.4,9.6],6),O([2.4,9.6],[2.4,6.7],6);let U=new zt(an(L,{order:!1}),this.penM);U.frustumCulled=!1,U.renderOrder=9,f.add(U)}update(t,e,n,s,r){this.lay(this.E.w,this.E.h),this.indoor([],0);let o=this.E.u;o.uRise.value=0,o.uPaint.value=0,o.uHatch.value=0,o.uHullShow.value=1;let a=s==="wide",u=r?1:it(e,.03,.4),l=a?18:20.5,c=l/2/Bf,m=Math.exp(j(Math.log(c),Math.log(this.D),u)),h=Math.abs(this.D-c)<.01?u:(m-c)/(this.D-c),f=a?[0,-.15*l]:[-.05*.46*l,-.165*l];{let g=1+7*Math.pow(1-u,2.4);this.pp.scale.set(g,1,g),this.pp.position.set(0,0,-6*(1-g))}this.pen.uDraw.value=r?1:Rt(e,.66,.94),tn(t,[j(zf[0]+f[0],this.T[0],h),0,j(zf[1]+f[1],this.T[1],h),m,90,0,Hf,j(-1.5,0,u)],0,n),t.near=m*.2,t.far=m+30,t.updateProjectionMatrix(),this.scene.updateMatrixWorld(!0)}};var Me=[{id:0,len:5,pose:[.93],cap:"\u534A\u591C\uFF0C\u62A5\u9986\u5F00\u95E8\u4E86\u3002",alt:"\u591C\u91CC\u4E00\u6761\u8857\uFF0C\u4E00\u5EA7\u6B6A\u6B6A\u7684\u5C0F\u62A5\u9986\u4EAE\u7740\u706F\uFF0C\u5C4B\u9876\u9876\u7740\u4E00\u4E2A\u5927\u6F0F\u6597\uFF0C\u95E8\u53E3\u7AD9\u7740\u6234\u62A5\u7EB8\u5E3D\u7684\u4EBA\uFF0C\u65C1\u8FB9\u505C\u7740\u9001\u62A5\u7684\u4E09\u8F6E\u8F66\u3002"},{id:1,len:5,pose:[.31],cap:"\u767E\u5EA6\u3001B \u7AD9\u3001\u5FAE\u535A\u3001\u77E5\u4E4E\u3001\u6296\u97F3\u3001\u8D34\u5427\uFF0C\u70ED\u641C\u90FD\u5F80\u8FD9\u513F\u6389\u3002",alt:"\u51E0\u767E\u6761\u8367\u5149\u9EC4\u7684\u70ED\u641C\u7EB8\u6761\u5728\u591C\u7A7A\u91CC\u6253\u7740\u65CB\uFF0C\u5F80\u62A5\u9986\u5C4B\u9876\u7684\u6F0F\u6597\u91CC\u704C\u3002"},{id:2,len:7,pose:[.255,.76],cap:"\u5148\u95EE\u4E00\u53E5\uFF1A\u8FD9\u4E8B\u8DDF\u770B\u62A5\u7684\u4EBA\u6709\u4EC0\u4E48\u5173\u7CFB\uFF1F",alt:"\u7EB8\u6761\u7A7F\u8FC7\u4E09\u5C42\u7B5B\u5B50\uFF0C\u4E00\u5C42\u6BD4\u4E00\u5C42\u5BC6\uFF0C\u5927\u591A\u6570\u6389\u4E86\u4E0B\u53BB\uFF0C\u6700\u540E\u53EA\u5269\u4E00\u6761\u3002"},{id:3,len:6,pose:[.62,.84],cap:"9 \u4E2A\u6765\u6E90\uFF0C23 \u6761\u4E8B\u5B9E\u3002\u5BF9\u4E0D\u4E0A\u7684\uFF0C\u4E0D\u8981\u3002",alt:"\u5269\u4E0B\u7684\u90A3\u6761\u70ED\u641C\u4ECE\u4E2D\u95F4\u6495\u5F00\uFF0C\u9732\u51FA\u540E\u9762\u7684\u6863\u6848\u5899\u3002\u5BF9\u4E0A\u7684\u4E00\u6761\u6761\u7F1D\u56DE\u53BB\uFF0C\u5BF9\u4E0D\u4E0A\u7684\u90A3\u6761\u76D6\u4E86\u7AE0\uFF0C\u4E22\u8FDB\u7089\u5B50\u3002"},{id:4,len:6,pose:[.27,.88],cap:"\u4E00\u4E2A\u8BB2\u9053\u7406\uFF0C\u4E00\u4E2A\u8BB2\u4EBA\u8BDD\uFF0C\u4E3B\u7F16\u628A\u4E24\u4EFD\u5408\u6210\u4E00\u4EFD\u3002",alt:"\u4FEF\u770B\u4E00\u5F20\u5706\u684C\uFF0C\u4E24\u4F4D\u5199\u7A3F\u7684\u9694\u7740\u684C\u5B50\u4E89\uFF1B\u4E3B\u7F16\u628A\u4E24\u4EFD\u7F3A\u7B14\u753B\u7684\u7A3F\u5B50\u53E0\u5728\u706F\u524D\uFF0C\u900F\u6210\u4E00\u7BC7\u3002"},{id:5,len:6,pose:[.36,.555],cap:"\u4E09\u4E2A\u5E73\u53F0\u4E09\u79CD\u5199\u6CD5\u3002\u5199\u5F97\u4E00\u6837\uFF1F\u9000\u56DE\u91CD\u5199\u3002",alt:"\u4E09\u53F0\u5370\u5237\u673A\u8F70\u8F70\u5730\u8F6C\u3002\u4E2D\u95F4\u90A3\u53F0\u5370\u5F97\u8DDF\u5DE6\u8FB9\u4E00\u6837\uFF0C\u7A3F\u5B50\u88AB\u5410\u4E86\u56DE\u6765\uFF0C\u76D6\u7740\u201C\u4E00\u6837\u201D\u3002"},{id:6,len:4.2,pose:[.85],cap:"\u6700\u540E\u8FD9\u4E00\u4E0B\uFF0C\u5F97\u4EBA\u6765\u3002",alt:"\u4E00\u8F66\u62A5\u7EB8\u88C5\u597D\u4E86\uFF0C\u8F66\u53D1\u52A8\u7740\u4E0D\u8D70\u3002\u95E8\u53E3\u7ACB\u7740\u4E00\u6839\u5927\u62C9\u6746\uFF0C\u724C\u5B50\u4E0A\u5199\u7740\u201C\u6CA1\u6709\u81EA\u52A8\u53D1\u5E03\u201D\u3002"},{id:7,len:7,pose:[.25,.5,.97],cap:"2026 \u5E74 10 \u6708 7 \u65E5\u300235.6 \u4E07\u6B21\u5C55\u73B0\uFF0C2,965 \u6B21\u9605\u8BFB\uFF0C\u7B2C\u4E00\u7B14\u6536\u5165\uFF0C5 \u5757\u94B1\u3002",alt:"\u4E00\u5EA7\u57CE\u4EAE\u8D77\u4E09\u5341\u4E94\u4E07\u591A\u6247\u7A97\uFF0C\u53C8\u706D\u5230\u53EA\u5269\u4E24\u5343\u4E5D\u767E\u591A\u76CF\uFF1B\u955C\u5934\u63A8\u5230\u62A5\u9986\u95E8\u53E3\u7684\u94C1\u76D2\uFF0C\u6389\u8FDB\u6765\u4E00\u679A\u4E94\u5143\u786C\u5E01\u3002"},{id:8,len:4.4,pose:[1],cap:"\u660E\u665A\u8FD8\u5F00\u95E8\u3002",alt:"\u4E00\u5F20\u644A\u5F00\u7684\u62A5\u7EB8\uFF0C\u7EB8\u89D2\u4F38\u51FA\u4E00\u6839\u7EBF\uFF0C\u5728\u9694\u58C1\u7A7A\u5730\u4E0A\u63CF\u51FA\u4E00\u5EA7\u8FD8\u6CA1\u76D6\u7684\u623F\u5B50\u3002"}];var ke=new URLSearchParams(location.search),He=i=>document.querySelector(i),Se=document.documentElement,hr=ke.has("workbench")&&!ot;ot&&Se.classList.add("production-scene");hr&&Se.classList.add("workbench-scene");var we=ke.has("still")||matchMedia("(prefers-reduced-motion: reduce)").matches,pv=i=>i.replace(/[^、，。？]+[、，。？]?/g,t=>`<span>${t}</span>`),Yf=He("main"),mv=He("nav"),gv='<div class="spread"><div class="next" aria-hidden="true"></div><article class="sheet production-sheet"><header><b>\u62A5\u9986 \xB7 \u6821\u6837</b><span id="production-edition">\u4ECA\u65E5\u6821\u6837 \xB7 \u672A\u53D1\u5E03</span></header><div class="fig" aria-hidden="true"></div><h2 id="production-paper-title"></h2><div class="production-paper-copy"><p id="production-paper-excerpt"></p><div class="production-paper-rule" aria-hidden="true"></div><button id="production-paper-open" type="button">\u5C55\u5F00\u8FD9\u5F20\u62A5\u7EB8 \u2197</button></div></article></div>';for(let i of Me){let t=document.createElement("section");t.id="s"+i.id,t.className="stage",t.style.setProperty("--n",we?i.pose.length*1.1:i.len),t.setAttribute("aria-label",i.alt),t.innerHTML=i.id===8?ot?gv:kf:`<div class="cap cap${i.id}">${i.id===0?"<h1>":"<p>"}${pv(i.cap)}${i.id===0?"</h1>":"</p>"}</div>`,Yf.append(t),i.el=t;let e=document.createElement("a");e.href="#s"+i.id,e.setAttribute("aria-label","\u7B2C "+i.id+" \u7AD9\uFF1A"+i.cap),e.innerHTML="<i></i>",mv.append(e),i.a=e}ot&&He("#production-paper-open").addEventListener("click",()=>window.dispatchEvent(new CustomEvent("newsroom:open-article")));He("main").insertAdjacentHTML("beforeend",'<div class="hint" aria-hidden="true"><svg viewBox="0 0 40 60"><path d="M20 4 C18 20 22 34 20 52 M8 40 C13 45 17 50 20 54 C24 49 28 45 33 41"/></svg></div>');var $n=innerHeight,Oi=innerWidth,Ln=[],no=()=>{let i=Yf.offsetHeight;Ln=Me.map(e=>e.el.offsetHeight?e.el.offsetTop:i),Ln.push(i);let t=He(".spread");t.style.top=Math.min(0,innerHeight-t.offsetHeight)+"px"},io=null,ss=null;async function xv(i){if(i&&!ss){let t=new wl;ss=t;try{await t.start(new URL("sound/",import.meta.url).href)}catch(e){throw ss=null,io=null,e}}return ss?.set(i),io=i?new bl(ss):null,!!i}function vv(i,t,e){io?.update({p:Me.map((n,s)=>s===i?t:s<i?1:0),on:i,slam:9,black:!1,d:1},e)}document.addEventListener("visibilitychange",()=>{!ss?.c||!io||(document.hidden?ss.c.suspend():ss.c.resume())});var ie,gn,Zn,Cl=-1,_v,En,In=null,Bi="webgl",dr=!1,os=0,Es=-1,Pl=!1,Ul=!1,Pu="",Il=0,Iu="wide",Zf=new Set,Tl=Number(ke.get("fps")),Ll=Number.isFinite(Tl)&&Tl>=1&&Tl<=60?1e3/Tl:1e3/30,Gf=0,is=0,ns=Ll,Ts=!1,to=0,Eu=0,cr=0,$f=i=>Number.isInteger(i)&&i>=0&&i<=8&&i!==7,yv=[.86,.05,.12,.15,.12,.19,.18,0,.01],Mv=[.93,.31,.7,.67,.72,.36,.85,0,.995],Kf=[5e3,8500,9e3,8500,9500,8500,7500,0,7e3];function Dl(i){return i===3&&Dt.confirmed===0?.53:Mv[i]}var fr=i=>new URL("stills/"+i+".jpg",import.meta.url).href;function Uu(i){let t=Me[8].el,e=Dt.article||Dt.drafts[0],n=i===8&&!!e?.title&&!!e?.body;if(t.classList.toggle("production-finish",n),!n)return;let s=He("#production-paper-title"),r=He("#production-paper-excerpt"),o=He("#production-edition");s.textContent=e.title,r.textContent=[...e.body].slice(0,180).join("")+(e.body.length>180?"\u2026":""),o.textContent=(Dt.synthetic?"\u5408\u6210\u6F14\u793A \xB7 \u975E\u771F\u5B9E\u65B0\u95FB":"\u4ECA\u65E5\u6821\u6837")+" \xB7 \u672A\u53D1\u5E03"}function Sv(i){let t=i.snapshot?lf(i.snapshot):!1;return t&&Bi==="webgl"&&(hf(),gn&&gn.strips.updateBig(gn.big)),t}function Jf(i,t,e){Bi!=="webgl"||!ie||(ie.u.uTime.value=e,ie.u.uFrame.value=we?0:Math.floor(e*6)%3,ie.u.uBoil.value=we?0:1,rs=99,ku(i,t,e,ro()),Se.dataset.tone=i===8?"ink":"chip")}function bv(i){let t=typeof i=="string"?i:"waiting";Se.dataset.productionPhase=t,Ts=t==="paused"}function wv(){if(we)return;let i=He("#production-wipe");i||(i=document.createElement("div"),i.id="production-wipe",i.setAttribute("aria-hidden","true"),document.body.append(i)),i.getAnimations().forEach(t=>t.cancel()),i.animate([{transform:"translateX(-115%) rotate(-3deg)",opacity:0},{transform:"translateX(-15%) rotate(-3deg)",opacity:.92,offset:.38},{transform:"translateX(220%) rotate(-3deg)",opacity:0}],{duration:1050,easing:"ease-in-out"})}function As(i={}){let t=Number(i.station);if(!$f(t))return!1;let e=Sv(i),n=performance.now(),s=In,r=s?.i!==t;if(bv(i.phase||"waiting"),Se.dataset.productionScene=String(t),r){let o=we?Dl(t):yv[t];In={i:t,p:o,from:o,target:Dl(t),elapsed:0,time:3,last:n},is=0,s&&wv(),t===5&&setTimeout(()=>{In?.i===5&&!Ts&&io?.sink.shot("press",0,1,1,0,!0)},450)}else In.target=Dl(t),In.last=n;if(Uu(t),t===8&&In.p>.5?Me[8].el.classList.add("production-unfolded"):r&&Me[8].el.classList.remove("production-unfolded"),Bi==="clips")return Lu(t),t===8&&Me[8].el.classList.add("production-unfolded"),!0;if(Bi==="stills"){let o=He("#production-still");return o&&!o.src.endsWith("/"+t+".jpg")&&(o.src=fr(t)),t===8&&Me[8].el.classList.add("production-unfolded"),!0}return(r||e||!os)&&(Wn.set(In.time,9),Tn.k=0,dr=!0),os||(os=requestAnimationFrame(Ou)),!0}function Ou(i){os=requestAnimationFrame(Ou);let t=In;if(!t||Bi!=="webgl"||document.hidden)return;let e=Math.min(1800,Math.max(0,i-t.last));if(t.last=i,(Ts||we)&&!dr)return;Ts||(t.elapsed+=e,t.time+=e/1e3);let n=i-Gf;if(!dr&&n+1.6<ns)return;let s=performance.now();Gf=i;let r=we?1:Vt(t.elapsed/Kf[t.i]),o=r*r*(3-2*r);t.p=t.from+(t.target-t.from)*o;try{Jf(t.i,t.p,t.time),vv(t.i,t.p,t.time)}catch(l){console.error("Production scene render failed; using original stills.",l),jf();return}dr=!1,t.i===8&&t.p>.75&&Me[8].el.classList.add("production-unfolded");let a=performance.now()-s;to||(to=i),Ts||(Eu++,i-to>=1600&&(window.__fps=Eu*1e3/(i-to),Eu=0,to=i));let u=a>Math.max(25,ns*.9)||n>Math.max(70,ns*2.25);is=u?is+1:Math.max(0,is-1),cr=u?0:cr+1,is>=5&&En>.65?(En=Math.max(.65,En-.15),ie.size(Oi,$n,En),is=0,cr=0):is>=7?(ns=Math.min(1e3,Math.max(Ll,ns*1.25)),is=0,cr=0):cr>=100&&ns>Ll&&(ns=Math.max(Ll,ns*.92),cr=0)}var Ev=new Set([3,4,5]),Tv=i=>innerWidth/Math.max(1,innerHeight)<=.82&&Ev.has(i)&&!Zf.has(i)?"portrait":"wide",Av=(i,t="wide")=>new URL("clips/"+(t==="portrait"?"portrait/":"")+i+".mp4",import.meta.url).href,Rv=(i,t="wide")=>t==="portrait"?new URL("stills/portrait/"+i+".jpg",import.meta.url).href:fr(i);function Nl(i){let t=He("#production-clip-label"),e=He("#production-clip-still");i==="ready"?(t.textContent="\u539F\u4F5C3D\u9884\u6E32\u67D3 \xB7 \u573A\u666F\u4EC5\u793A\u610F\uFF0C\u7A3F\u7B7E\u4E3A\u672C\u6B21\u6570\u636E",e.hidden=!0,Se.dataset.productionRender="clips"):(t.textContent=i==="failed"?"\u539F\u4F5C\u793A\u610F\u9759\u5E27 \xB7 \u672C\u6B21\u5185\u5BB9\u89C1\u5B9E\u51B5\u7A3F\u7B7E":"\u539F\u4F5C\u793A\u610F\u9759\u5E27 \xB7 \u6B63\u5728\u8F7D\u51653D\u7247\u6BB5",e.hidden=!1,Se.dataset.productionRender="stills")}function Lu(i){let t=He("#production-video"),e=He("#production-clip-still");if(!t||!e)return;let n=Tv(i),s=Av(i,n);Pu!==s&&(Il=Es===i&&Number.isFinite(t.currentTime)?t.currentTime:0,Es=i,Pu=s,Iu=n,Pl=!1,Ul=!1,Se.dataset.productionClipVariant=n,e.src=Rv(i,n),Nl("loading"),t.pause(),t.src=s,t.playbackRate=1,t.load()),t.playbackRate=1,Ts||we?t.pause():!t.ended&&!Ul&&t.play().catch(()=>{})}function Cv(){Bi="clips",Se.classList.add("production-clips"),Se.dataset.tone="chip",Ei=!0,Ti=!0;let i=document.createElement("video");i.id="production-video",i.muted=!0,i.defaultMuted=!0,i.playsInline=!0,i.preload="auto",i.setAttribute("aria-label","\u539F\u4F5C\u771F\u5B9E3D\u9884\u6E32\u67D3\u65E0\u58F0\u7247\u6BB5");let t=document.createElement("img");t.id="production-clip-still",t.alt="\u539F\u4F5C\u793A\u610F\u9759\u5E27",t.src=fr(0);let e=document.createElement("span");e.id="production-clip-label",e.textContent="\u539F\u4F5C\u793A\u610F\u9759\u5E27 \xB7 \u6B63\u5728\u8F7D\u51653D\u7247\u6BB5",document.body.prepend(i,t),document.body.append(e);let n=()=>In&&Es===In.i&&i.src===Pu&&(!i.currentSrc||i.currentSrc===i.src),s=()=>{n()&&i.readyState>=2&&!i.error&&(Pl=!0,Ul=!1,Nl("ready"),(Ts||we)&&i.pause())};i.addEventListener("loadedmetadata",()=>{n()&&Il>0&&Number.isFinite(i.duration)&&(i.currentTime=Math.min(Il,i.duration),Il=0)}),i.addEventListener("loadeddata",s),i.addEventListener("playing",s),t.addEventListener("error",()=>{Iu==="portrait"&&t.src!==fr(Es)&&(t.src=fr(Es))}),i.addEventListener("error",()=>{if(!(Bi!=="clips"||!n()||!i.error)){if(Iu==="portrait"){Zf.add(Es),Lu(Es);return}Ul=!0,Pl=!1,Nl("failed")}}),addEventListener("resize",()=>{In&&Lu(In.i)}),window.__bao={productionScene:As,goto:r=>As({station:r,phase:Se.dataset.productionPhase})},As({station:0,phase:"idle",snapshot:{}}),Bu("clips"),Pl||Nl("loading")}function Bu(i){Bi=i,Se.dataset.productionRender=i,window.__ready=i==="webgl"?"ok":i==="clips"?"clips":"flat",window.dispatchEvent(new CustomEvent("newsroom:production-ready",{detail:{mode:i}}))}function jf(){let i=In,t=i?.i??0;Bi="stills",cancelAnimationFrame(os),os=0,Se.classList.add("production-fallback");let e=He("#production-still");e||(e=document.createElement("img"),e.id="production-still",e.alt="\u539F\u4F5C\u793A\u610F\u9759\u5E27\uFF1B\u5B9E\u65F6\u5185\u5BB9\u4EE5\u672C\u6B21\u9009\u9898\u6570\u636E\u4E3A\u51C6",document.body.prepend(e)),e.src=fr(t);let n=He("#production-fallback-label");n||(n=document.createElement("span"),n.id="production-fallback-label",n.textContent="\u539F\u4F5C\u793A\u610F\u9759\u5E27 \xB7 \u672C\u6B21\u5185\u5BB9\u89C1\u5B9E\u51B5\u7A3F\u7B7E",document.body.append(n)),window.__bao={...window.__bao||{},productionScene:As,goto:s=>As({station:s,phase:Se.dataset.productionPhase,snapshot:{...Dt}})},Se.dataset.productionScene=String(t),Uu(t),t===8&&Me[8].el.classList.add("production-unfolded"),Bu("stills")}var Fl=()=>{if(ot){jf();return}if(!Se.classList.contains("flat")){if(hr){Se.classList.add("flat","workbench-fallback"),Ei=!0;let i=document.createElement("img");i.className="workbench-still",i.alt="\u62A5\u9986\u539F\u4F5C\u9759\u5E27\uFF08WebGL\u4E0D\u53EF\u7528\u65F6\u7684\u964D\u7EA7\uFF09",document.body.append(i);let t=e=>{Number.isInteger(e)&&e>=0&&e<=8&&(i.src="stills/"+e+".jpg")};t(+ke.get("s")||0),window.addEventListener("message",e=>{e.origin===location.origin&&e.source===parent&&e.data?.type==="newsroom:scene"&&t(Number(e.data.station))}),window.__ready="flat",parent.postMessage({type:"newsroom:scene-ready",mode:"stills"},location.origin);return}Se.classList.add("flat"),Ei=!0,Ui();for(let i of Me)i.id<8?i.el.insertAdjacentHTML("afterbegin",`<img src="stills/${i.id}.jpg" alt="${i.alt}" width="1280" height="800" loading="lazy">`):i.el.querySelector(".fig").innerHTML='<img src="stills/8.jpg" alt="" width="640" height="720" loading="lazy">';Se.dataset.tone="ink",window.__ready="flat"}},so=matchMedia("(pointer: coarse)").matches||Math.min(Oi,$n)<600;function Al(i){let t=innerWidth,e=Math.max(innerHeight,He("#c").clientHeight||0);!i&&t===Oi&&Math.abs(e-$n)<130||(Oi=t,$n=e,ie.size(t,e,En),Zn.aspect=t/e,no())}var ro=()=>Oi/$n>.82?"wide":"tall";function as(i){let t=0,e=Se.classList.contains("held")?6:8;for(;t<e&&i>=Ln[t+1];)t++;let n=Me[t],s=Ln[t+1]-Ln[t];return[t,Vt((i-Ln[t])/s)]}var Ol=(i,t)=>Vt((t-Ln[i])/Math.max(1,Ln[i+1]-Ln[i])),Vf=(i,t)=>Ln[i]+(Ln[i+1]-Ln[i])*t,li=null,Bl=performance.now(),Du=Bl,Ei=null,rs=0,Wf=[0,0,()=>new fl(ie,so),()=>new _l(ie),()=>new ml(ie),()=>new gl(ie),()=>new Sl(ie),()=>new Ml(ie,so),()=>new El(ie)],Qf=[],zu=i=>Qf[i]||=Wf[i]&&Wf[i](),Nu=i=>{ie.r.setClearColor(i.bg??1058346,1),ie.r.info.reset(),ie.r.setRenderTarget(null),ie.r.clear(),ie.r.render(i.scene,Zn)};function ku(i,t,e,n){let s=ie.u;if(i<=1){gn||=new jr(ie,so);let r=i?1:t,o=i?Math.max(1e-4,t):0,a=we?1:Vt(Math.max(rs/6.2,r/.09));Tu!==0&&(Tu=0,s.uShadowOn.value=1,gn.key="",s.uLineA.value=1),s.uDraw.value=a<1?1-Math.pow(1-a,1.15):1,s.uDrawn.value=a,s.uHullShow.value=a,gn.update(Zn,r,o,e,n,we),Nu(gn)}else{Tu=1;let r=zu(i);r&&(r.update(Zn,t,e,n,we,i===6?{k:Xf(e),auto:Tn.auto}:void 0),Nu(r),i===6&&Nv(r,t,Xf(e)))}}var Tu=0,Ti=!1,Tn={on:!1,at:0,auto:!1,k:null},Pv=5.2,ur=0,Au=0,Xf=i=>Tn.k??(Tn.on?we?1:Vt((i-Tn.at)/Pv):0);function Ui(i,t){Tn.on||(Tn.on=!0,Tn.auto=!!t,Tn.at=i?Iv():-99,Se.classList.remove("held"),no(),Ai.setAttribute("aria-pressed","true"),i&&Lv(t?"\u4E3B\u7F16\u66FF\u4F60\u62C9\u4E86\u3002\u8F66\u5F00\u8D70\u4E86\uFF0C\u5F80\u4E0B\u8FD8\u6709\u4E24\u7AD9\u3002":"\u8F66\u5F00\u8D70\u4E86\uFF0C\u5F80\u4E0B\u8FD8\u6709\u4E24\u7AD9\u3002"))}var Iv=()=>(performance.now()-Bl)/1e3,Lv=i=>{He("#say").textContent=i},Ai=document.createElement("button");Ai.type="button";Ai.id="lever";Ai.innerHTML='<span>\u62C9\u4E00\u4E0B<svg viewBox="0 0 24 34" aria-hidden="true"><path d="M12 2C11 12 13 20 12 31M4 22C7 25 10 28 12 31C14 28 17 25 21 21"/></svg></span>';Ai.setAttribute("aria-pressed","false");Me[6].el.append(Ai);Ai.addEventListener("click",()=>Ui(!0));var Dv=new X;function Nv(i,t,e){let n=Dv.copy(i.hand).project(Zn);Ai.style.transform=`translate(${((n.x+1)/2*Oi).toFixed(1)}px,${((1-n.y)/2*$n).toFixed(1)}px)`,Ai.classList.toggle("on",t>ln.wait-.02&&!e&&!we)}function Fv(i,t){let[e,n]=as(t);if(Tn.on||e!==6||n<ln.wait){ur=0,Au=0;return}ur+=i,ur>4.2&&Au<1&&(Au=1),ur>8&&Ui(!0,!0)}for(let i of["wheel","touchstart","pointermove","keydown"])addEventListener(i,()=>{ur=Math.min(ur,0)},{passive:!0});var tp=(i,t)=>{let[e]=as(i);return Wn.step(e,Ol(4,i),Ol(5,i),t)},Uv=(i,t,e)=>{let[n]=as(i),s=Me.map((r,o)=>Ol(o,i));return e!==void 0&&tp(i,e),n===5&&(s[5]=Wn.pe),{p:s,on:n,slam:Wn.dt,black:Wn.black!==null&&Wn.dt<0,d:Vt(Math.max(t,Ol(0,i)/.09))}};function eo(i,t,e){ie.u.uTime.value=t,ie.u.uFrame.value=(we?0:Math.floor(t*8))%3;let[n,s]=as(i);if(we&&!Ti){let r=Me[n].pose;s=r[Math.min(r.length-1,s*r.length|0)],t=3;let o=n+"|"+s+"|"+Oi+"|"+$n;if(o===Fu)return;Fu=o}Ti||tp(i,t),n===5&&!Ti&&!we&&(s=Wn.pe),n!==6&&Ai.classList.remove("on"),ku(n,s,t,ro()),Ov(i,s)}var Fu="",qf={7:[.05,.07,2,3],6:[.54,.6,2,3],5:[.19,.23,.9,.94],4:[.12,.16,.92,.95],0:[.9,.95,2,3],1:[.22,.28,.4,.44],2:[.1,.16,.78,.84],3:[.3,.35,.97,1]};function Ov(i,t){let[e]=as(Math.min(i+(we?0:$n*.5),Ln[9]-1)),[n,s]=as(i),r=we?t:n===5&&!Ti?Wn.pe:s;Cl!==e&&(Me[Cl]?.a.removeAttribute("aria-current"),Me[e].a.setAttribute("aria-current","true"),Cl=e);for(let o in qf){let a=qf[o],u=Me[o].cap$||=Me[o].el.querySelector(".cap");if(!u)continue;let l=we?+(+o===n):+o===n?it(r,a[0],a[1])*(1-it(r,a[2],a[3])):+o==0&&n===1?1-it(r,.02,.08):0;u.style.opacity=l.toFixed(3),u.style.visibility=l<.01?"hidden":"visible"}if(n===7){let o=Me[7].span$||=Me[7].el.querySelectorAll(".cap span");[.05,.1,.4,.8,nn.hit+.012].forEach((a,u)=>{o[u].style.opacity=it(r,a,a+.02).toFixed(3)})}{let o=n===8?"":"0",a=Me[8].sp$||=He(".spread");a.style.opacity!==o&&(a.style.opacity=o)}n===8&&(Me[8].in$||=Me[8].el.querySelectorAll("header,h2 span,li")).forEach((a,u)=>{let l=we?1:it(r,.36+u*.038,.42+u*.038);a.style.opacity=l.toFixed(3),a.style.visibility=l<.02?"hidden":"visible",a.style.transform=l<1?`translateY(${((1-l)*14).toFixed(1)}px)`:""}),Se.dataset.tone=n===8?"chip":n===0?r<.72?"ink":"chalk":n===1&&r<.14?"chalk":"chip",Se.classList.toggle("started",i>$n*.06)}var Rl=0;function Bv(i,t){let[e,n]=as(li),s=-1;for(let a=2;a<=Math.min(Se.classList.contains("held")?7:8,e+2);a++)if(!Qf[a]){s=a;break}if(s<0||(Rl=t<1?Rl+i:0,Rl<.35&&!(s<=e+1&&n>.3)))return;Rl=0;let r=zu(s),o=ro();for(let a of Me[s].pose)r.update(Zn,a,1,o,!0,{k:0}),Nu(r);Fu=""}function ep(i){if(requestAnimationFrame(ep),Ei)return;let t=Math.min(.1,(i-Du)/1e3);Du=i,rs+=t;let e=scrollY;li=li===null||we||Math.abs(e-li)>$n*6?e:li+(e-li)*(1-Math.exp(-t*7)),Math.abs(e-li)<.3&&(li=e),Cl>=0&&Bv(t,Math.abs(e-li)),eo(li,(i-Bl)/1e3,t),Fv(t,li),zv(t)}var Ru=0,Cu=0,ws=0;function zv(i){if(Ru+=i,++Cu<45)return;let t=Cu/Ru;window.__fps=t,Ru=Cu=0,!document.hidden&&(t<42?ws++:ws=Math.max(0,ws-.5),ws>=2&&En>1?(En=Math.max(1,En-.25),ie.size(Oi,$n,En),ws=0):ws>=3&&(ie.u.uHullPx.value=.001,ws=0))}async function kv(){if(ot&&ke.get("film")==="clips"){Cv();return}try{let t=document.createElement("canvas");if(ke.has("flat")||!t.getContext("webgl2"))return Fl()}catch{return Fl()}if(await Promise.all([document.fonts.load("40px Bao","\u62A5\u9986"),document.fonts.load("40px Shou","\u70ED\u641C"),document.fonts.load("800 24px Song","\u62A5\u9986")]).catch(()=>{}),_v=En=+(ke.get("dpr")||Math.min(devicePixelRatio||1,so?1.75:2)),He("#c").addEventListener("webglcontextlost",()=>Fl()),ie=new cl(He("#c")),Zn=new yn(30,1,1,220),!hr&&!ot&&(gn=new jr(ie,so)),Al(!0),!hr&&!ot){let t=ro(),e=n=>{ie.r.clear(),ie.r.render(n,Zn)};gn.update(Zn,1,.3,1,t,we),e(gn.scene),gn.big.visible=!0,e(gn.scene),gn.update(Zn,1,0,1,t,we),gn.first.visible=!0,e(gn.scene),gn.key="";for(let n of[2,3]){let s=zu(n);s.update(Zn,.5,1,t),e(s.scene),s.update(Zn,.74,1,t),e(s.scene)}ie.u.uShadowOn.value=1,eo(scrollY,0,0),ie.r.getContext().finish()}let i=(t,e,n=3)=>{Ei=Ti=!0,Wn.set(n,ke.has("hit")?+ke.get("hit"):t===5&&e<.01?null:9),t>6&&Ui(),ke.has("pull")&&(Tn.k=+ke.get("pull"));let s=Vf(t,Math.min(e,.99999));Se.style.scrollBehavior="auto",scrollTo(0,s),rs=ke.has("draw")?+ke.get("draw")*6.2:99,eo(s,n,0)};if(window.__bao={slam:Wn,rec:(t,e,n)=>{Ei=!0,Ti=!1,Se.style.scrollBehavior="auto",scrollTo(0,t),rs=n*6.2,eo(t,e,0)},state:Uv,pullAt:t=>{Ui(),Object.assign(Tn,{on:!0,at:t,k:null,auto:!1})},pull:(t,e)=>{Ui(),Tn.k=t,Tn.auto=!!e},goto:i,play:()=>{Ei=null,Ti=!1},E:ie,info:()=>({...ie.r.info.render,dpr:En,fps:window.__fps}),tops:()=>Ln,yOf:Vf,draw:t=>{rs=t*6.2},frame:(t,e,n=99)=>{Ei=!0,rs=n,eo(t,e,0)}},ot){window.__bao.productionScene=As,window.__bao.sound=xv,window.__bao.goto=(t,e,n=3)=>$f(t)?(e=Number.isFinite(e)?Vt(e):Dl(t),In={i:t,p:e,from:e,target:e,elapsed:Kf[t],time:n,last:performance.now()},Se.dataset.productionScene=String(t),Uu(t),Wn.set(n,9),Tn.k=0,Jf(t,e,n),!0):!1,window.__bao.play=()=>{os||(os=requestAnimationFrame(Ou))},Ei=!0,Ti=!0,As({station:0,phase:"idle",snapshot:{}}),addEventListener("resize",()=>{Al(!0),dr=!0}),document.fonts.ready.then(()=>{no(),dr=!0}),Bu("webgl");return}if(hr){let t=null,e=0,n=0,s=68,r=!1,o=[.58,.06,.12,.17,.16,.2,.23,.25,.46],a=[.93,.31,.7,.77,.72,.36,.85,.5,.99],u=[4200,4200,4300,4e3,4300,4300,3600,4200,4e3],l=(f,g)=>{ie.u.uTime.value=g,ie.u.uFrame.value=Math.floor(g*8)%3,ku(t.i,f,g,ro())},c=(f,g,x=!0)=>{let p=Number.isFinite(g)?o[f]+Vt(g)*(a[f]-o[f]):a[f];if(t?.i===f&&Math.abs(t.target-p)<.002)return;let d=t?.i===f?t.p:x&&!we?o[f]:p;t={i:f,p:d,from:d,target:p,at:performance.now()},r=!1,n=0,e=performance.now(),i(f,d,3),parent.postMessage({type:"newsroom:scene-rendered",station:f},location.origin)};window.addEventListener("message",f=>{if(f.origin!==location.origin||f.source!==parent||f.data?.type!=="newsroom:scene")return;let g=Number(f.data.station);!Number.isInteger(g)||g<0||g>8||c(g,typeof f.data.progress=="number"?f.data.progress:void 0)});let m=Number(ke.get("s")||0);c(Number.isInteger(m)&&m>=0&&m<=8?m:0,void 0,!1),addEventListener("resize",()=>{Al(!0),t&&i(t.i,t.p,3)});let h=f=>{if(requestAnimationFrame(h),!t||r||document.hidden||f-e<s)return;let g=f-e,x=performance.now();e=f;let p=Vt((f-t.at)/u[t.i]),d=p*p*(3-2*p);t.p=t.from+(t.target-t.from)*d,l(t.p,3+(f-t.at)/1e3),n=performance.now()-x>100||g>250?n+1:Math.max(0,n-1),n>=2&&En>.6?(En=Math.max(.6,En-.2),ie.size(Oi,$n,En),n=0,s=Math.max(110,s)):n>=3&&(t.p=t.target,l(t.p,3),r=!0,parent.postMessage({type:"newsroom:scene-performance",mode:"pose"},location.origin))};!we&&!ke.has("capture")&&requestAnimationFrame(h),parent.postMessage({type:"newsroom:scene-ready",mode:"webgl"},location.origin)}else ke.has("s")?(i(+ke.get("s"),+(ke.get("p")||0),+(ke.get("t")||3)),!ke.has("t")&&ke.has("live")&&(Ei=null,Ti=!1)):rs=0;addEventListener("resize",()=>Al()),document.fonts.ready.then(no),window.__ready="ok",Bl=Du=performance.now(),requestAnimationFrame(ep)}addEventListener("keydown",i=>{if(ot||hr||i.altKey||i.metaKey||i.ctrlKey||i.key!=="ArrowRight"&&i.key!=="ArrowLeft")return;let[t]=as(scrollY+4),e=Vt(t+(i.key==="ArrowRight"?1:-1),0,8);i.preventDefault(),e>6&&Ui(),Me[e].el.scrollIntoView({behavior:"auto"})});for(let i of[7,8])Me[i].a.addEventListener("click",()=>Ui());ot||(/^#s[78]$/.test(location.hash)||we?Ui():Se.classList.add("held"));no();kv().catch(()=>Fl());
/*! For license information please see app.js.LEGAL.txt */
