# 字体：选题天天换，所以收全 GB2312 的 6763 个汉字，再加源码里用到的字。
# 用法：python3 tools/fonts.py WDXL滑油字.ttf 站酷快乐体.ttf 思源宋体可变.ttf
#   bao  画里的印刷字   shou 画里的手写字   song 网页上要读的字（思源宋体，粗 800）
import sys, glob, os, subprocess, tempfile
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
dest = os.path.join(root, '../../public/newsroom/scene/fonts'); os.makedirs(dest, exist_ok=True); tmpd = tempfile.mkdtemp()
def gb():
    for a in range(0xA1, 0xF8):
        for b in range(0xA1, 0xFF):
            try: yield bytes([a, b]).decode('gb2312')
            except UnicodeDecodeError: pass
used = ''.join(open(f, encoding='utf8').read() for f in glob.glob(root + '/src/*'))
text = ''.join(sorted(set(gb()) | set(c for c in used if ord(c) > 0x7f) | set(map(chr, range(32, 127))) | set('—–‘’“”…·•×÷°℃€£¥™®①②③④⑤⑥⑦⑧⑨⑩')))
tf = os.path.join(tmpd, 'chars.txt'); open(tf, 'w', encoding='utf8').write(text)
for src, out, w in [(sys.argv[1], 'bao', None), (sys.argv[2], 'shou', None), (sys.argv[3], 'song', 800)]:
    if w:
        tmp = os.path.join(tmpd, out + '.ttf'); subprocess.check_call([sys.executable, '-m', 'fontTools.varLib.instancer', src, f'wght={w}', '-o', tmp]); src = tmp
    o = f'{dest}/{out}.woff2'
    subprocess.check_call([sys.executable, '-m', 'fontTools.subset', src, '--text-file=' + tf, '--flavor=woff2', '--layout-features=', '--no-hinting', '--desubroutinize', '--name-IDs=0,1,2,13,14', '--output-file=' + o])
    from fontTools.ttLib import TTFont
    have = TTFont(o).getBestCmap(); print(out, os.path.getsize(o) // 1024, 'KB', '缺', sum(ord(c) not in have for c in gb()), '个')
