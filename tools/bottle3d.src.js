import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
export async function init(canvas,opts){
  const gl=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,premultipliedAlpha:true});
  gl.setPixelRatio(1);gl.setSize(canvas.width,canvas.height,false);gl.setClearColor(0,0);
  const [gltf,tex]=await Promise.all([new GLTFLoader().loadAsync(opts.glb),new THREE.TextureLoader().loadAsync(opts.atlas)]);
  tex.flipY=false;tex.colorSpace=THREE.NoColorSpace;tex.minFilter=THREE.LinearMipmapLinearFilter;tex.anisotropy=4;
  let mesh=null;gltf.scene.updateMatrixWorld(true);gltf.scene.traverse(o=>{if(o.isMesh&&!mesh)mesh=o});
  if(!mesh)throw new Error('no mesh');
  const g=mesh.geometry.clone();g.applyMatrix4(mesh.matrixWorld);g.deleteAttribute('uv');g.computeVertexNormals();g.computeBoundingBox();
  const bb=g.boundingBox,cx=(bb.min.x+bb.max.x)/2,cz=(bb.min.z+bb.max.z)/2;
  g.translate(-cx,0,-cz);g.computeBoundingBox();
  const y0=g.boundingBox.min.y,y1=g.boundingBox.max.y;
  const mat=new THREE.ShaderMaterial({uniforms:{atlas:{value:tex},uY:{value:new THREE.Vector2(y0,y1)},uFront:{value:opts.front||0},normalMatrix_:{value:new THREE.Matrix3()}},
   vertexShader:`varying vec3 vP;varying vec3 vN;void main(){vP=position;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform sampler2D atlas;uniform mat3 normalMatrix_;float luma_(vec3 c){return dot(c,vec3(.3,.6,.1));}uniform vec2 uY;uniform float uFront;varying vec3 vP;varying vec3 vN;
   void main(){float a=atan(vP.x,vP.z)-uFront;float s=sin(a),c=cos(a);float v=clamp((uY.y-vP.y)/(uY.y-uY.x),0.,1.);v=clamp(v,.002,.998);
    vec2 f=vec2((s+1.)*.25,v);vec2 b=vec2(.5+(-s+1.)*.25,v);
    f.x=clamp(f.x,.003,.497);b.x=clamp(b.x,.503,.997);
    vec3 cf=texture2D(atlas,f).rgb,cb=texture2D(atlas,b).rgb;
    float m=smoothstep(-.22,.22,c);vec3 col=mix(cb,cf,m);
    vec3 Nm=normalize(vN);
    vec3 Nc=normalize(normalMatrix_*vec3(vP.x,0.,vP.z));
    vec3 N=normalize(mix(Nm,Nc,.8));
    vec3 V=vec3(0.,0.,1.);
    vec3 alb=pow(col,vec3(2.2));
    vec3 L1=normalize(vec3(-.55,.5,.7)),L2=normalize(vec3(.8,.15,.45)),L3=normalize(vec3(.1,.9,-.5));
    float d1=max(dot(N,L1),0.),d2=max(dot(N,L2),0.);
    float hemi=.5+.5*N.y;
    vec3 lit=alb*(vec3(.42,.43,.47)*mix(.55,1.,hemi)+vec3(1.,.97,.92)*d1*.95+vec3(.7,.78,1.)*d2*.32);
    float ao=smoothstep(0.,.14,(vP.y-uY.x)/(uY.y-uY.x))*.35+.65;lit*=ao;
    vec3 H1=normalize(L1+V);float sp1=pow(max(dot(N,H1),0.),70.)*.55;
    float soft=pow(max(dot(N,normalize(L1+V)),0.),14.)*.12;
    float band=smoothstep(.3,.0,abs(N.x+.45))*smoothstep(.0,.25,N.z)*.13;
    float fr=pow(1.-max(dot(N,V),0.),3.);
    float rim=pow(max(dot(N,L3),0.),2.)*.1+fr*.22*max(dot(N,L2)+.35,0.);
    float gloss=1.-clamp(luma_(alb)*.0,0.,1.);
    lit+=vec3(1.,.98,.95)*(sp1+soft+band)+vec3(.8,.9,1.)*rim;
    lit=lit/(1.+lit*.18);
    col=pow(lit,vec3(1./2.2));
    gl_FragColor=vec4(col,1.);}`});
  const m=new THREE.Mesh(g,mat);const pivot=new THREE.Group();pivot.add(m);
  const scene=new THREE.Scene();scene.add(pivot);
  const H=y1-y0,Wd=(bb.max.x-bb.min.x)*1.04,Hv=Wd*canvas.height/canvas.width;
  const cam=new THREE.OrthographicCamera(-Wd/2,Wd/2,y0+Hv,y0,-10,10);cam.position.set(0,0,5);
  return {render(th){pivot.rotation.y=th;pivot.updateMatrixWorld(true);m.modelViewMatrix.multiplyMatrices(cam.matrixWorldInverse,m.matrixWorld);mat.uniforms.normalMatrix_.value.getNormalMatrix(m.modelViewMatrix);gl.render(scene,cam)},size:{h:H,w:bb.max.x-bb.min.x}};
}
