shader_type sky;
uniform vec3 sun = vec3(-0.35,0.32,-0.88);
uniform float daylight = 1.0;
uniform float clouds = 0.58;
float hash(vec2 p){
    vec3 v = fract(vec3(p.xyx) * vec3(.139,.131,.123));
    v += dot(v, v.yzx + 23.71);
    return fract((v.x+v.y)*v.z);
}
float noise(vec2 p){
    vec2 i = floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
void sky(){
    vec3 d=EYEDIR;
    float h=clamp(d.y,0.,1.);
    float glow=max(0.,dot(sun,d));
    vec3 night=mix(vec3(.12,.20,.32),vec3(.035,.049,.15),sqrt(h));
    vec3 day=mix(vec3(1.,.899,.707),vec3(.17,.64,.86),smoothstep(-.14,.45,h));
    day=mix(day,vec3(.075,.33,.65),h*h);
    vec3 col=mix(night,day,daylight);
    col+=vec3(1.,.67,.32)*(pow(glow,12.)*.42+pow(glow,100.)*.48);
    col+=vec3(1.45,1.22,.76)*smoothstep(.998,.9984,glow);
    if(h>.012){
        vec2 p=d.xz/(h+.02);
        if(clouds>0.){
            vec2 u=p*1.24+TIME*.008;
            float n=noise(u)*.65+noise(u*2.4)*.25+noise(u*5.1)*.10;
            float cloud=smoothstep(.48,.68,n)*smoothstep(.02,.19,h);
            col=mix(col,mix(vec3(.19,.26,.39),vec3(1.,.969,.88),daylight),cloud*clouds);
        }
        vec2 stars=p*108.;
        col+=step(.996,hash(floor(stars)))*(1.-daylight)*smoothstep(.35,.0,length(fract(stars)-.5));
    }
    COLOR=col;
}
