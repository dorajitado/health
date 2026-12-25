import sys,os; sys.path.insert(0,os.path.dirname(__file__))
from device import *
if '이번 주' not in text(): sh('am','force-stop','kr.carelog.app'); sh('am','start','-n','kr.carelog.app/.MainActivity'); time.sleep(5)
tap('검사'); tap('질문과 알림 설정'); sh('input','swipe','700','2300','700','900','300'); time.sleep(.8); tap('켜기'); shot('n1'); tap('저장하기'); time.sleep(1.5); shot('n2')
t=text(); print('권한 창:',t[:120])
if 'Allow' in t: tap('Allow') if t.count('Allow')==1 else sh('pm','grant','kr.carelog.app','android.permission.POST_NOTIFICATIONS')
time.sleep(1)
old=sh('settings','get','secure','show_ime_with_hard_keyboard').strip(); sh('settings','put','secure','show_ime_with_hard_keyboard','1')
tap('검사 결과 적기') if '검사 결과 적기' in text() else None
b=[box(n) for n in tree().iter('node') if 'EditText' in n.get('class')]; print('입력칸',len(b))
if b: sh('input','tap',str(b[1][0]+200),str((b[1][1]+b[1][3])//2)); time.sleep(2); shot('n3'); sh('input','keyevent','4')
if old in('null',''): sh('settings','delete','secure','show_ime_with_hard_keyboard')
else: sh('settings','put','secure','show_ime_with_hard_keyboard',old)
tap('뒤로') if '검사 결과 적기' in text() else None
print('알람:',[l.strip()[:150] for l in sh('dumpsys','alarm').splitlines() if 'kr.carelog.app.REMIND' in l][:4])
