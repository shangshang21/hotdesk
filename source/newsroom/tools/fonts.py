# 字体子集：把用到的字抠出来。用法：python3 tools/fonts.py WDXL滑油字.ttf 站酷快乐体.ttf 思源宋体可变.ttf
#   bao  画里的印刷字   shou 画里的手写字   song 网页上要读的字（思源宋体，粗 800）
import sys, glob, os, subprocess
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd = lambda fs: ''.join(open(root + '/src/' + f, encoding='utf8').read() for f in fs)
pick = lambda t: ''.join(sorted(set(c for c in t if ord(c) > 0x7f) | set(chr(i) for i in range(32, 127))))
dest = os.path.join(root, '../../public/newsroom/scene/fonts'); os.makedirs(dest, exist_ok=True)
allsrc = [os.path.basename(f) for f in glob.glob(root + '/src/*')]
page = [f for f in ['stations.js', 'index.html', 'main.js', 'spread.js'] if f in allsrc]
import re
strip = lambda t: re.sub(r"//.*|/\*[\s\S]*?\*/|alt: '[^']*'", '', t)   # 注释里的字不进子集
jobs = [(sys.argv[1], 'bao', strip(rd(allsrc)), None), (sys.argv[2], 'shou', strip(rd(allsrc)), None), (sys.argv[3], 'song', strip(rd(page)), 800)]
for src, out, text, w in jobs:
    if w:
        tmp = root + f'/tmp/{out}.ttf'; os.makedirs(os.path.dirname(tmp), exist_ok=True)
        if not os.path.exists(tmp): subprocess.check_call([sys.executable, '-m', 'fontTools.varLib.instancer', src, f'wght={w}', '-o', tmp])
        src = tmp
    c = pick(text); o = f'{dest}/{out}.woff2'
    subprocess.check_call([sys.executable, '-m', 'fontTools.subset', src, '--text=' + c, '--flavor=woff2', '--layout-features=', '--no-hinting', '--desubroutinize', '--name-IDs=0,1,2,13,14', '--output-file=' + o])
    print(out, os.path.getsize(o) // 1024, 'KB', len(c), '字')
