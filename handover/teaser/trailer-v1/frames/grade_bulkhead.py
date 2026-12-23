# Act 3 bulkhead grade (Gerry, Dec 23): brighten modestly, boost crimson warning light; composition untouched.
from PIL import Image, ImageFilter
import numpy as np
src = Image.open('tease_kay_bulkhead_orig.jpg').convert('RGB')
a = np.asarray(src).astype(np.float32)/255.0
r,g,b = a[...,0],a[...,1],a[...,2]
Y = 0.2126*r + 0.7152*g + 0.0722*b
# red dominance mask (soft) for crimson light / red reflections; exclude cyan (g,b >> r)
redness = np.clip((r - np.maximum(g,b)) / np.maximum(r,1e-4), 0, 1)
red_mask = np.clip((redness - 0.25)/0.45, 0, 1)
cyan = np.clip((np.minimum(g,b) - r)/0.15, 0, 1)
# 1) modest global midtone lift (gamma) blended less on deep blacks to keep corridor mood
gamma = 0.80
lift = np.power(a, gamma)
shadow_keep = np.clip(Y/0.06, 0, 1)[...,None]          # 0 in pure black, 1 above ~0.06
out = a + (lift - a) * (0.55 + 0.45*shadow_keep)
# 2) crimson boost: push red channel up and deepen the crimson saturation in red-lit midtones
bk = 0.30
o = out.copy()
o[...,0] = out[...,0] + bk * red_mask * (1 - out[...,0]) * np.clip(out[...,0]*2.2, 0, 1)
o[...,1] = out[...,1] * (1 - 0.12*red_mask)
o[...,2] = out[...,2] * (1 - 0.08*red_mask)
# 3) glow around the warning strip lights: blur of bright red pixels added as crimson halo
bright_red = (red_mask * np.clip((r - 0.35)/0.4, 0, 1)).astype(np.float32)
glow = np.asarray(Image.fromarray((bright_red*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(28))).astype(np.float32)/255
glow2 = np.asarray(Image.fromarray((bright_red*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(80))).astype(np.float32)/255
halo = np.clip(glow*0.9 + glow2*0.6, 0, 1)
crimson = np.array([0xF0,0x52,0x5A],np.float32)/255
for c in range(3):
    o[...,c] = o[...,c] + 0.38*halo*crimson[c]*(1-o[...,c])
# 4) keep the cyan terminal as-is in hue (don't tint it red); let it brighten only modestly
for c in range(3):
    o[...,c] = cyan*np.maximum(o[...,c], np.power(a[...,c],0.9)) + (1-cyan)*o[...,c]
o = np.clip(o, 0, 1)
Image.fromarray((o*255+0.5).astype(np.uint8)).save('tease_kay_bulkhead.jpg', quality=95, subsampling=0)
Yo = 0.2126*o[...,0]+0.7152*o[...,1]+0.0722*o[...,2]
print('mean Y before %.4f after %.4f'%(Y.mean(), Yo.mean()))
print('clipped frac before %.5f after %.5f'%((a.max(2)>=0.995).mean(), (o.max(2)>=0.995).mean()))
