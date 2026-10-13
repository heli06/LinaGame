import os
from PIL import Image

IMG_DIR = r'e:/GameProject/src/assets/images'
FILES = [
    '莉娜jkmac接受采访.png',
    '莉娜工位往外拍.png',
    '达美茵披萨门店.png',
    '桌游初具规模.png',
    '莉娜工牌拍照图.png',
    '搬家图片.jpg',
    '莉娜住处门口图片.jpg',
]
MAX = 1280
QUALITY = 82

for f in FILES:
    p = os.path.join(IMG_DIR, f)
    if not os.path.exists(p):
        print('skip (not found):', f)
        continue
    im = Image.open(p)
    if im.mode in ('RGBA', 'LA', 'P'):
        bg = Image.new('RGB', im.size, (255, 255, 255))
        if im.mode == 'P':
            im = im.convert('RGBA')
        bg.paste(im, mask=im.split()[-1])
        im = bg
    else:
        im = im.convert('RGB')
    w, h = im.size
    if max(w, h) > MAX:
        scale = MAX / max(w, h)
        im = im.resize((int(w * scale), int(h * scale)), Image.LANCZOS)
    base = os.path.splitext(f)[0]
    out = os.path.join(IMG_DIR, base + '.jpg')
    before = os.path.getsize(p)
    im.save(out, 'JPEG', quality=QUALITY, optimize=True, progressive=True)
    after = os.path.getsize(out)
    print(f'{f}: {before//1024}KB -> {after//1024}KB')
    if out != p:
        os.remove(p)
print('done')
