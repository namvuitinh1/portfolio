// Vật phẩm: 14 khung phim rải trong các màn và ba thế giới lạc.
import { T, gio } from './chat.js';
import { V, tien } from './hinh.js';
const VS = 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
/* một khung phim nhỏ phát sáng, luôn quay mặt về người xem */
export function khungPhim(id, s = 1) {
  const g = new T.Group(), a = { value: 1 }, m = new T.Mesh(new T.PlaneGeometry(3.9, 3), new T.ShaderMaterial({ transparent: true, uniforms: { uT: gio, a, n9: { value: id.length * 1.7 + id.charCodeAt(id.length - 1) } }, vertexShader: VS, depthWrite: false,
    fragmentShader: `varying vec2 v;uniform float uT,a,n9;void main(){vec2 p=(v-.5)*3.+.5;float tho=pow(.5+.5*sin(uT*1.5+n9),3.);if(p.x<0.||p.x>1.||p.y<0.||p.y>1.){vec2 q9=max(abs(p-.5)-.5,0.)*vec2(1.3,1.);float g9=exp(-length(q9)*4.2)*smoothstep(1.,.55,length((v-.5)*2.));gl_FragColor=vec4(vec3(1.,.72,.3),g9*(.06+.62*tho)*a);return;}float vi=step(.14,p.y)*step(p.y,.86);vec2 l=vec2(fract(p.x*6.)-.5,min(p.y,1.-p.y)-.07);float lo=step(abs(l.x),.24)*step(abs(l.y),.032);
      float tr=step(.07,p.x)*step(p.x,.93)*vi;float q=length((p-vec2(.5,.5))*vec2(1.3,1.));vec3 c=vec3(.05,.03,.03);c=mix(c,mix(vec3(1.,.93,.66),vec3(1.,.5,.1),smoothstep(0.,.55,q)),tr);c=mix(c,vec3(1.,.8,.4),lo);
      float x=smoothstep(.16,.0,abs(fract(p.x*.6+p.y*.3-uT*.35)-.5));c+=x*.45*tr;gl_FragColor=vec4(c*(.42+.75*tho),a);}` }));
  const cham = new T.Mesh(new T.PlaneGeometry(3.6, 3.2), new T.MeshBasicMaterial({ visible: false })); cham.userData.vat = id; m.renderOrder = 25; g.add(m, cham); g.scale.setScalar(s); g.userData = { id, s, a, cham, lay: 0 }; return g;
}
export function capNhat(k, cam, hien, dt) { const u = k.userData; if (u.lay) u.lay += dt; k.visible = hien && u.lay < .7; if (!k.visible) return; const p = u.lay / .7; k.quaternion.copy(cam.quaternion); k.rotateZ(Math.sin(gio.value * 1.3 + u.s) * .16 + p * 5); k.scale.setScalar(u.s * (1 + .06 * Math.sin(gio.value * 3) + p * 1.6)); u.a.value = 1 - p; }

