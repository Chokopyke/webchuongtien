"""Đóng gói thư mục demo4/ thành một file ../demo4.html (ảnh, CSS, JS nhúng sẵn).
studio.js được build từ studio.src.js: npx esbuild studio.src.js --bundle --minify --format=iife --outfile=studio.js (cần three@0.170.0)"""
import base64,json,pathlib,re
d=pathlib.Path(__file__).parent;rd=lambda n:(d/n).read_text(encoding='utf-8')
im={p.stem:'data:image/webp;base64,'+base64.b64encode(p.read_bytes()).decode() for p in sorted((d/'img').glob('*.webp'))}
h=rd('index.html');inhtml=set(re.findall(r'src="img/([\w-]+)\.webp"',h))
h=re.sub(r'src="img/([\w-]+)\.webp"',lambda m:f'src="{im[m[1]]}"',h)
h=h.replace('<link rel="stylesheet" href="style.css">','<style>\n'+rd('style.css')+'</style>')
js=lambda s:'<script>'+s.replace('</script','<\\/script')+'</script>'
used={k:v for k,v in im.items() if k not in inhtml or k.startswith('hero-')}
h=h.replace('<script src="stones.js"></script>',js('window.CT_IMG='+json.dumps(used))+js(rd('stones.js'))+js(rd('studio.js'))).replace('<script src="app.js"></script>',js(rd('app.js')))
(d.parent/'demo4.html').write_text(h,encoding='utf-8');print(round(len(h)/1e6,1),'MB')
