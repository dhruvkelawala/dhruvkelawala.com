#version 300 es
precision highp float;
uniform sampler2D landscape;
uniform vec2 size;
uniform vec2 pointer;
uniform float time;
uniform float scroll;
uniform vec3 growth;
out vec4 color;

float noise(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(.1031,.1030,.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  vec2 uv = p / size;
  vec2 sampleAt = p;
  // The distant sky and river lag behind the ground as we descend.
  float distanceLayer = 1. - smoothstep(115., 202., p.y);
  sampleAt.y -= scroll * distanceLayer * 31.;
  float wind = sin(p.x*.054 + time*1.7) + .5*sin(p.y*.24 + time*2.1);
  vec3 base = texture(landscape, sampleAt / size).rgb;
  if (p.y < 135. && base.b > .83 && base.g > .68) {
    sampleAt.x += sin(time*.13)*min(11., size.x*.024) * smoothstep(35.,84.,p.y);
  } else if (p.y > 184. && p.y < 197. && base.b > .68) {
    sampleAt.x += 2.5 * sin(p.y*94. + time*1.4);
  } else if (p.y > 42. && p.y < 307. && base.g > base.b*1.7 && base.g > .38) {
    sampleAt.x += .58 * wind;
  }
  color = texture(landscape, sampleAt / size);
  if (p.y < 208. || p.y > 292.) return;

  // Grow individual blades in staggered rows. Each plot's repository history
  // determines its mature height. A pointer parts the grass as it passes.
  float density = uv.x < .36 ? growth.x : (uv.x < .645 ? growth.y : growth.z);
  for (int i=0; i<3; i++) {
    float row = floor(p.y/5.) + float(i);
    float offset = mod(row*17., 7.);
    vec2 cell = vec2(floor((p.x+offset)/7.), row);
    float seed = noise(cell);
    if (seed > .66) continue;
    vec2 root = vec2(cell.x*7.+3.5-offset, row*5.+floor(seed*7.));
    float y = root.y - p.y;
    float height = (2. + 8.*seed + 2.*density) * (.8 + .2*sin(.72*time + seed*22.));
    if (y < 0. || y > height) continue;
    float t = y / height;
    float touch = (1. - smoothstep(0., 29., length(root - pointer))) * sign(root.x - pointer.x);
    float x = root.x + (1.2*wind + 2.8*touch) * t*t;
    if (abs(x-p.x) < .6 + .45*(1.-t)) {
      vec3 tip = mix(vec3(.55,.79,.17), vec3(.85,.94,.32),seed);
      color.rgb = mix(vec3(.18,.53,.17),tip,t) * (1. - .32*smoothstep(247.,292.,p.y));
    }
  }
}
