from PIL import Image, ImageDraw
import glob, sys
fs = sorted(glob.glob(sys.argv[1]))
out = sys.argv[2]
W, H = 640, 360
cols = 5
rows = (len(fs) + cols - 1) // cols
sh = Image.new('RGB', (cols * W, rows * (H + 20)), (0, 0, 0))
d = ImageDraw.Draw(sh)
for i, f in enumerate(fs):
    im = Image.open(f).convert('RGB').resize((W, H))
    x = (i % cols) * W
    y = (i // cols) * (H + 20)
    sh.paste(im, (x, y + 20))
    d.text((x + 4, y + 3), f.split('/')[-1], fill=(255, 255, 0))
sh.save(out, quality=85)
print(len(fs), out)
