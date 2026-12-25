# 연결된 에뮬레이터/폰의 디버그 앱을 화면 요소로 조작합니다.
import subprocess,sys,re,time
import xml.etree.ElementTree as ET
SP=sys.argv[1]
def sh(*a): return subprocess.run(['adb','shell',*a],capture_output=True,encoding='utf-8',errors='replace').stdout
def tree():
    for _ in range(4):
        sh('uiautomator','dump','/sdcard/u.xml'); t=sh('cat','/sdcard/u.xml')
        if '<hierarchy' in t: return ET.fromstring(t[t.index('<'):].strip())
        time.sleep(1)
def box(n): return list(map(int,re.findall(r'\d+',n.get('bounds'))))
def find(s,cls=None):
    for _ in range(6):
        c=[n for n in tree().iter('node') if s in ((n.get('text') or '')+'|'+(n.get('content-desc') or '')) and (cls is None or cls in n.get('class'))]
        if c: return c[-1]
        time.sleep(.7)
    raise SystemExit('못 찾음: '+s+' / 화면: '+text()[:600])
def tap(s,cls=None):
    b=box(find(s,cls)); sh('input','tap',str((b[0]+b[2])//2),str((b[1]+b[3])//2)); time.sleep(.7)
def text(): return ' '.join((n.get('text') or n.get('content-desc') or '') for n in tree().iter('node') if n.get('text') or n.get('content-desc'))
def shot(n):
    open(f'{SP}/{n}.png','wb').write(subprocess.run(['adb','exec-out','screencap','-p'],capture_output=True).stdout)
def has(s,m): t=text(); print('통과' if s in t else '실패',m, '' if s in t else t[:400],flush=True)
