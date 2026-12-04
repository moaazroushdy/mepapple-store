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
  const mat=new THREE.ShaderMaterial({uniforms:{atlas:{value:tex},uY:{value:new THREE.Vector2(y0,y1)},uFront:{value:opts.front||0}},
   vertexShader:`varying vec3 vP;varying vec3 vN;void main(){vP=position;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform sampler2D atlas;uniform vec2 uY;uniform float uFront;varying vec3 vP;varying vec3 vN;
   void main(){float a=atan(vP.x,vP.z)-uFront;float s=sin(a),c=cos(a);float v=clamp((uY.y-vP.y)/(uY.y-uY.x),0.,1.);v=clamp(v,.002,.998);
    vec2 f=vec2((s+1.)*.25,v);vec2 b=vec2(.5+(-s+1.)*.25,v);
    f.x=clamp(f.x,.003,.497);b.x=clamp(b.x,.503,.997);
    vec3 cf=texture2D(atlas,f).rgb,cb=texture2D(atlas,b).rgb;
    float m=smoothstep(-.22,.22,c);vec3 col=mix(cb,cf,m);
    vec3 N=normalize(vN);float d=max(dot(N,normalize(vec3(-.35,.45,.85))),0.);float sp=pow(max(dot(reflect(vec3(0,0,-1),N),normalize(vec3(-.35,.45,.85))),0.),24.)*.12;
    col=col*(.62+.48*d)+sp;gl_FragColor=vec4(col,1.);}`});
  const m=new THREE.Mesh(g,mat);const pivot=new THREE.Group();pivot.add(m);
  const scene=new THREE.Scene();scene.add(pivot);
  const H=y1-y0,Wd=(bb.max.x-bb.min.x)*1.04,Hv=Wd*canvas.height/canvas.width;
  const cam=new THREE.OrthographicCamera(-Wd/2,Wd/2,y0+Hv,y0,-10,10);cam.position.set(0,0,5);
  return {render(th){pivot.rotation.y=th;gl.render(scene,cam)},size:{h:H,w:bb.max.x-bb.min.x}};
}
