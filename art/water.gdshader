shader_type spatial;
render_mode cull_disabled, unshaded;
uniform float daylight=1.;
uniform float ice=0.;
uniform float detail=1.;
uniform vec3 sun;
varying vec3 world;
void vertex(){
    world=(MODEL_MATRIX*vec4(VERTEX,1.)).xyz;
}
void fragment(){
    vec2 p=world.xz;
    vec3 eye=normalize(CAMERA_POSITION_WORLD-world);
    float f=pow(1.-abs(eye.y),3.);
    float t=TIME*1.1*(1.-ice);
    float a=sin(p.x*1.9+p.y*5.+t)+.54*sin(p.y*12.5-p.x*3.+t*1.4);
    float b=sin(p.y*9.-p.x*2.+sin(p.x*5.+t)+t);
    float wave=(a+b)*.043*detail;
    vec3 refl=reflect(-eye,normalize(vec3(wave,1.,b*.09*detail)));
    vec3 stream=mix(vec3(.05,.46,.49),vec3(.76,.915,.93),clamp(f+wave,0.,1.));
    vec3 base=mix(stream,vec3(.51,.79,.89)+wave,ice);
    float shine=pow(max(0.,dot(refl,sun)),80.);
    ALBEDO=(base+vec3(1.,.75,.4)*shine)*(.3+.7*daylight);
}
