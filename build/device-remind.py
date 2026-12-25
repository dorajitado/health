import sys,os; sys.path.insert(0,os.path.dirname(__file__))
from device import *
P='kr.carelog.app'
sh('am','force-stop',P); sh('am','start','-n',P+'/.MainActivity'); time.sleep(5)
tap('검사','Button'); tap('질문과 알림 설정'); time.sleep(1); tap('켜기'); time.sleep(.5); shot('r1'); tap('저장하기'); time.sleep(2); shot('r2')
a=[box(n) for n in tree().iter('node') if n.get('text')=='Allow']; print('권한 창',len(a))
if a: sh('input','tap',str((a[0][0]+a[0][2])//2),str((a[0][1]+a[0][3])//2))
time.sleep(1); print('설정:',sh('run-as',P,'cat','files/remind.json'))
al=lambda:[l.strip()[:110] for l in sh('dumpsys','alarm').splitlines() if 'kr.carelog.app.REMIND' in l and 'tag' in l]
print('예약:',len(al()))
now=int(sh('date','+%s')); f=lambda s:sh('date','-d','@%d'%(now+s),'+%H:%M').strip()
j='{"on":true,"am":"%s","pm":"%s"}'%(f(60),f(120)); subprocess.run(['adb','shell',"run-as kr.carelog.app sh -c 'cat > files/remind.json'"],input=j.encode()); print(j,sh('run-as',P,'cat','files/remind.json'))
# 화면을 새로 열면 예약이 다시 잡힙니다. force-stop 은 알람을 지우므로 쓰지 않습니다.
sh('am','start','-n',P+'/.MainActivity','--activity-clear-task'); time.sleep(3); sh('input','keyevent','3')
