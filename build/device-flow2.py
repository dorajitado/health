import sys,os; sys.path.insert(0,os.path.dirname(__file__))
from device import *
def start():
    sh('am','force-stop','kr.carelog.app'); sh('am','start','-n','kr.carelog.app/.MainActivity')
    for _ in range(10):
        time.sleep(1.5)
        if '이번 주' in text(): return
start(); has('1일 기록','껐다 켜도 기록 유지'); shot('k1')
tap('검사'); has('구글 시트에 보관하기','연결 안내'); shot('k2')
tap('검사 결과 적기'); tap('총콜레스테롤','EditText') if '총콜레스테롤' in text() else sh('input','tap','700','800'); time.sleep(1.5); shot('k3'); sh('input','keyevent','4'); time.sleep(.6)
sh('input','keyevent','4'); time.sleep(.8)
tap('진료'); has('1일 불편','진료 문장'); tap('종이 한 장'); tap('인쇄 또는'); time.sleep(5); shot('k4'); sh('input','keyevent','4'); time.sleep(1)
start(); tap('검사'); tap('구글 시트에 연결'); time.sleep(5); shot('k5'); print('연결 결과:',text()[:300])
