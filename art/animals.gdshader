shader_type spatial;
render_mode cull_disabled;
uniform vec4 gait;
uniform vec3 shape;
void vertex() {
    float h = max(shape.y, 0.1);
    float foot = 1.0 - smoothstep(.04, .36, VERTEX.y/h);
    float side = sign(VERTEX.x * VERTEX.z);
    float beat = sin(gait.x) * side;
    VERTEX.z += beat * foot * gait.y * h * .14;
    VERTEX.y += max(0., cos(gait.x) * side) * foot * gait.y * h * .09;
    float nose = smoothstep(.47, .89, VERTEX.z / max(.1,shape.z)) * smoothstep(.3,.53,VERTEX.y/h);
    VERTEX.y -= nose * (.08+.10*sin(gait.x*.7)) * (1.-gait.y) * h;
    VERTEX.x += nose * sin(gait.x * 1.3) * .038 * h;
}
void fragment(){
    ALBEDO = COLOR.rgb;
    ROUGHNESS = .96;
}
