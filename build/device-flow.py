import sys,os; sys.path.insert(0,os.path.dirname(__file__))
from device import *
has('무엇이 불편하세요','첫 화면'); tap('시작하기'); has('기록하기','홈'); shot('h1')
tap('기록하기'); s=[n for n in tree().iter('node') if 'SeekBar' in n.get('class')][0]; b=box(s); y=(b[1]+b[3])//2; w=b[2]-b[0]
sh('input','swipe',str(b[0]+w//12),str(y),str(b[0]+int(w*.62)),str(y),'500'); time.sleep(.6); shot('h2')
tap('다음'); tap('명치'); tap('커피'); shot('h3')
sh('input','keyevent','4'); time.sleep(.8); has('다음','뒤로가기: 상세에서 점수로'); tap('다음'); tap('저장하기'); has('휴대폰에 저장했어요','오프라인 저장'); shot('h4')
sh('input','keyevent','4'); time.sleep(.8); has('이번 주','뒤로가기: 홈으로')
sh('am','force-stop','kr.carelog.app'); sh('am','start','-n','kr.carelog.app/.MainActivity'); time.sleep(4); has('다시 기록','껐다 켜도 기록 유지'); shot('h5')
tap('급할 때'); tap('119 전화하기'); time.sleep(2); print('전화 앱:',[l.strip()[:120] for l in sh('dumpsys','activity','activities').splitlines() if 'ResumedActivity' in l][:1]); shot('h6')
