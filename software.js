'use strict';
// WebGL-less WebViews. Draw the existing Three.js scene into a bounded CPU depth buffer.
// Flat directional shading, perspective-correct UVs and masked foliage; no second game state.
function canvasRenderer(canvasEl){
 const canvas2=canvasEl.cloneNode(false);canvasEl.replaceWith(canvas2);
 const ctx=canvas2.getContext('2d',{alpha:false});
 if(!ctx)throw Error('Недоступны WebGL и Canvas 2D');
 const model=new T.Matrix4(),mv=new T.Matrix4(),local=new T.Matrix4(),eye=new T.Vector3(),v=new T.Vector3(),sunV=new T.Vector3();
 const textures=new WeakMap(),poly=new Float32Array(20),src=new Float32Array(15);
 let w,h,frame,depth,pix,f,near,camera,hand,lab,mist,day,fr,fg,fb,pr=1;
 let projected=new Float32Array(16384);
 function size(x,y){
  const k=MIN(1,540/x,350/y);w=canvas2.width=MAX(1,Math.round(k*x));h=canvas2.height=MAX(1,Math.round(k*y));
  frame=ctx.createImageData(w,h);pix=frame.data;depth=new Float32Array(w*h)
 }
 function texture(m){
  if(!m||!m.image?.width)return null;
  if(textures.has(m))return textures.get(m);
  let t=null;
  try{
   const n=m.image.width>400?256:128,a=document.createElement('canvas');a.width=a.height=n;
   const c=a.getContext('2d');c.drawImage(m.image,0,0,n,n);
   t={data:c.getImageData(0,0,n,n).data,n,mask:n-1,x:m.repeat.x*n,y:m.repeat.y*n*(m.flipY?-1:1)}
  }catch{}
  textures.set(m,t);return t
 }
 function skyFill(){
  const horizon=clamp(.5+camera.rotation.x*f/h,.03,1.3);
  for(let y=0;y<h;y++){
   const k=clamp((horizon-y/h)*2),a=lab?0:k*day;
   let r=fr-72*a,g=fg-32*a,b=fb+8*a;
   for(let j=y*w*4,end=j+w*4;j<end;j+=4){pix[j]=r;pix[j+1]=g;pix[j+2]=b;pix[j+3]=255}
  }
 }
 function tri(a,b,c,r,g,blue,texel,light){
  const za=1/poly[a+2],zb=1/poly[b+2],zc=1/poly[c+2],
  x=w*.5+poly[a]*za,y=h*.5+poly[a+1]*za,
  bx=w*.5+poly[b]*zb,by=h*.5+poly[b+1]*zb,cx=w*.5+poly[c]*zc,cy=h*.5+poly[c+1]*zc;
  const x0=MAX(0,Math.ceil(MIN(x,bx,cx))),x1=MIN(w-1,Math.floor(MAX(x,bx,cx))),
  y0=MAX(0,Math.ceil(MIN(y,by,cy))),y1=MIN(h-1,Math.floor(MAX(y,by,cy)));
  if(x0>x1||y0>y1)return;
  const area=(by-cy)*(x-cx)+(cx-bx)*(y-cy);
  if(abs(area)<.16)return;
  const dax=(by-cy)/area,day0=(cx-bx)/area,dbx=(cy-y)/area,dby=(x-cx)/area;
  const ua=poly[a+3]*za,ub=poly[b+3]*zb,uc=poly[c+3]*zc,va=poly[a+4]*za,vb=poly[b+4]*zb,vc=poly[c+4]*zc;
  for(let j=y0;j<=y1;j++){
   let A=dax*(x0-cx)+day0*(j-cy),B=dbx*(x0-cx)+dby*(j-cy);
   for(let i=x0,k=j*w+i;i<=x1;i++,k++,A+=dax,B+=dbx){
    const C=1-A-B;if(A<-.00001||B<-.00001||C<-.00001)continue;
    const z=A*za+B*zb+C*zc;if(z<=depth[k])continue;
    const d=1/z;let R=r,G=g,L=blue;
    if(texel){
     const u=Math.floor((ua*A+ub*B+uc*C)*d*texel.x)&texel.mask;
     const v=Math.floor((va*A+vb*B+vc*C)*d*texel.y)&texel.mask;
     const at=4*(u+texel.n*v),data=texel.data;if(data[at+3]<110)continue;
     R*=data[at]/225;G*=data[at+1]/225;L*=data[at+2]/225
    }
    let warm=0;
    if(heat&&abs(d+fireEye.z)<6){
     const x0=(i-w*.5)*d/f-fireEye.x,y0=(h*.5-j)*d/f-fireEye.y,z0=d+fireEye.z;
     const r2=x0*x0+y0*y0+z0*z0;
     if(r2<36)warm=heat*(1-r2/36)/(3+r2)
    }
    const fog=hand?0:MIN(1,d*d*mist);
    let lamp=0;
    if(!hand&&lightOn&&mode==='play'&&d<27){
     const dx=(i-w*.5)/f,dy=(j-h*.5)/f;
     lamp=MAX(0,1-7*(dx*dx+dy*dy))*(1-d/27)*1.45
    }
    const lum=(light+lamp)*(1-fog);
    depth[k]=z;const n=k*4;
    pix[n]=R*lum+fr*fog+warm*(22+R*.36);pix[n+1]=G*lum+fg*fog+warm*(8+G*.14);pix[n+2]=L*lum+fb*fog+warm*2
   }
  }
 }
 function raster(mesh,material,instance){
  const m=material;
  if(!m||!m.visible||m.opacity<.13||m===mat.contact||mesh===sky||mesh===shaft)return;
  const geo0=mesh.geometry,attr=geo0.attributes,pos=attr.position;
  if(!pos||!geo0.boundingSphere)return;
  if(instance>=0){mesh.getMatrixAt(instance,local);model.multiplyMatrices(mesh.matrixWorld,local)}
  else model.copy(mesh.matrixWorld);
  const ball=geo0.boundingSphere;
  // Instanced shell bounds describe the entire batch, so cull instances by their individual scale.
  const scale=model.getMaxScaleOnAxis(),radius=instance>=0?scale*1.6:ball.radius*scale;
  if(instance>=0)eye.setFromMatrixPosition(model);else eye.copy(ball.center).applyMatrix4(model);
  eye.applyMatrix4(camera.matrixWorldInverse);
  const range=-eye.z;
  if(range+radius<near||range-radius>60||abs(eye.x)>range*w/(2*f)+radius*2.7||abs(eye.y)>range*h/(2*f)+radius*2||radius*f<range*1.6)return;
  mv.multiplyMatrices(camera.matrixWorldInverse,model);
  const uv=attr.uv,idx=geo0.index?.array,mm=mv.elements;
  if(projected.length<pos.count*5)projected=new Float32Array(pos.count*6);
  if(mesh.isSkinnedMesh)mesh.skeleton.update();
  let reject=31;
  for(let j=0,k=0;j<pos.count;j++,k+=5){
   v.fromBufferAttribute(pos,j);
   if(mesh.isSkinnedMesh&&mesh.boneTransform)mesh.boneTransform(j,v);
   const x=v.x,y=v.y,z=v.z;
   projected[k]=(mm[0]*x+mm[4]*y+mm[8]*z+mm[12])*f;
   projected[k+1]=-(mm[1]*x+mm[5]*y+mm[9]*z+mm[13])*f;
   projected[k+2]=-(mm[2]*x+mm[6]*y+mm[10]*z+mm[14]);
   const px=projected[k],py=projected[k+1],depth0=projected[k+2],xEdge=depth0*w*.5,yEdge=depth0*h*.5;
   reject&=(px< -xEdge?1:0)|(px>xEdge?2:0)|(py< -yEdge?4:0)|(py>yEdge?8:0)|(depth0<near?16:0);
   projected[k+3]=uv?uv.getX(j):0;projected[k+4]=uv?uv.getY(j):0
  }
  if(reject)return;
  const ic=instance>=0?mesh.instanceColor?.array:null,q=instance*3;
  const R=255*sqrt((m.color?.r??1)*(ic?ic[q]:1)),G=255*sqrt((m.color?.g??1)*(ic?ic[q+1]:1)),B=255*sqrt((m.color?.b??1)*(ic?ic[q+2]:1));
  const map=uv?texture(m.map):null,lit=m.isMeshBasicMaterial||m.blending===T.AdditiveBlending;
  const count=idx?idx.length:pos.count;
  for(let j=0;j+2<count;j+=3){
   const ia=(idx?idx[j]:j)*5,ib=(idx?idx[j+1]:j+1)*5,ic0=(idx?idx[j+2]:j+2)*5;
   if(MAX(projected[ia+2],projected[ib+2],projected[ic0+2])<near)continue;
   if(projected[ia+2]>near&&projected[ib+2]>near&&projected[ic0+2]>near){
    const x0=projected[ia]/projected[ia+2],x1=projected[ib]/projected[ib+2],x2=projected[ic0]/projected[ic0+2];
    if(MIN(x0,x1,x2)>w*.5||MAX(x0,x1,x2)<-w*.5)continue;
    const y0=projected[ia+1]/projected[ia+2],y1=projected[ib+1]/projected[ib+2],y2=projected[ic0+1]/projected[ic0+2];
    if(MIN(y0,y1,y2)>h*.5||MAX(y0,y1,y2)<-h*.5)continue;
    const area=(x1-x0)*(y2-y0)-(y1-y0)*(x2-x0);
    if(abs(area)<.25||m.side===T.FrontSide&&area>0)continue
   }
   for(let k=0;k<5;k++){src[k]=projected[ia+k];src[5+k]=projected[ib+k];src[10+k]=projected[ic0+k]}
   let n=0;
   for(let a=10,b=0;b<15;a=b,b+=5){
    const u=src[a+2],z=src[b+2];
    if((u>=near)!==(z>=near)){
     const k=(near-u)/(z-u);for(let l=0;l<5;l++)poly[n++]=src[a+l]+k*(src[b+l]-src[a+l])
    }
    if(z>=near)for(let l=0;l<5;l++)poly[n++]=src[b+l]
   }
   if(n<15)continue;
   const dx=(src[5]-src[0])/f,dy=(src[1]-src[6])/f,dz=src[2]-src[7],ex=(src[10]-src[0])/f,ey=(src[1]-src[11])/f,ez=src[2]-src[12];
   const nx=dy*ez-dz*ey,ny=dz*ex-dx*ez,nz=dx*ey-dy*ex;
   const diffuse=MAX(0,(nx*sunV.x+ny*sunV.y+nz*sunV.z)/sqrt(nx*nx+ny*ny+nz*nz+1e-18));
   const light=lit?1.32:(hand?.71:lab?.44:.43*day+.13)+diffuse*(lab?.23:.77*day);
   tri(0,5,10,R,G,B,map,light);if(n===20)tri(0,10,15,R,G,B,map,light)
  }
 }
 function visit(obj){
  if(obj.isSprite)return
  if(!obj.isMesh)return;
  const m=Array.isArray(obj.material)?obj.material[0]:obj.material;
  if(obj.isInstancedMesh){for(let i=0;i<obj.count;i++)raster(obj,m,i)}
  else raster(obj,m,-1)
 }
 function pass(root,cam0){
  hand=root===view;camera=cam0;near=cam0.near;
  root.updateMatrixWorld(true);camera.updateMatrixWorld(true);
  f=h*.5*camera.projectionMatrix.elements[5];
  lab=mode!=='menu'&&p.zone;day=mode==='menu'?1:1-.7*clamp((p.clock-185)/100);
  fr=lab?16:176*day;fg=lab?28:171*day;fb=lab?28:151*day;
  mist=lab?.0013:.00024;
  heat=0;
  if(!hand){
   skyFill();
   if(!lab&&flame.visible){fireEye.copy(lamp.position).applyMatrix4(camera.matrixWorldInverse);heat=lamp.intensity}
  }
  sunV.set(.46,.79,-.67).transformDirection(camera.matrixWorldInverse);
  depth.fill(0);root.traverseVisible(visit)
 }
 // Composite the same animated image as WebGL, testing each pixel against world depth.
 let lastFire=-1,fireData;
 const fireEye=new T.Vector3();
 let heat=0;
 function drawDrum(){
  if(lab||!flame.visible)return;
  v.copy(flame.position).applyMatrix4(camera.matrixWorldInverse);
  const d=-v.z;if(d<=near)return;
  const k=f/d,bw=flame.scale.x*k,bh=flame.scale.y*k,x=w*.5+v.x*k-bw*.5,y=h*.5-v.y*k-bh*.5;
  const x0=MAX(0,Math.ceil(x)),x1=MIN(w,Math.ceil(x+bw)),y0=MAX(0,Math.ceil(y)),y1=MIN(h,Math.ceil(y+bh));
  if(x1<=x0||y1<=y0)return;
  if(lastFire!==fireFrame){fireData=fireCtx.getImageData(0,0,fireW,fireH).data;lastFire=fireFrame}
  for(let j=y0;j<y1;j++){
   const row=Math.floor((j-y)*fireH/bh)*fireW;
   for(let i=x0;i<x1;i++){
    const p0=j*w+i;if(depth[p0]>1/d)continue;
    const s=4*(row+Math.floor((i-x)*fireW/bw)),alpha=fireData[s+3]/255;
    if(!alpha)continue;
    for(let b=0;b<3;b++){const at=p0*4+b;pix[at]+=(fireData[s+b]-pix[at])*alpha}
   }
  }
 }
 function present(){
  pass(scene,cam);drawDrum();
  if(mode!=='menu')pass(view,handsCam);
  ctx.putImageData(frame,0,0);
  if(mode!=='menu'&&flash.visible){
   v.setFromMatrixPosition(flash.matrixWorld).project(handsCam);
   ctx.drawImage(glowTex.image,(v.x+1)*w/2-h*.19,(1-v.y)*h/2-h*.19,h*.38,h*.38)
  }
 }
 document.querySelector('.version').textContent+=' · CPU';
 return {cpu:true,domElement:canvas2,shadowMap:{},getContext:()=>ctx,getPixelRatio:()=>pr,setPixelRatio:k=>pr=k,setSize:size,present}
}
