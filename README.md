# 케어로그

하루 두 번, 몸 상태를 10초 만에 적는 안드로이드 앱입니다. 기록은 휴대폰에 저장되고, 연결하면 본인 구글 시트에도 올라갑니다.

- 슬라이더로 0~10점 기록, 2점부터만 추가 질문
- 두 가지 생활 습관을 번갈아 해보는 14일 실험
- 진료 때 말할 문장과 A4 한 장 출력
- 검사 결과와 재검 일정 정리
- 아침, 밤 알림

진단이나 치료를 위한 앱이 아닙니다. 119 안내 문구는 아직 의료진 감수를 받지 않았습니다.

## 설치
[설치안내.md](설치안내.md)를 보세요. 설치 파일은 [케어로그.apk](케어로그.apk)입니다.

## 폴더
| 위치 | 내용 |
|---|---|
| `android/` | 안드로이드 프로젝트 (Java, WebView) |
| `build/ui.mjs`, `design.mjs`, `app.js` | 화면과 동작 원본 |
| `build/sync.js` | 구글 시트 동기화 |
| `build/test-sync.js` | 동기화 테스트 |
| `build/device*.py` | 에뮬레이터 점검 스크립트 |

## 빌드
```
node build/ui.mjs
node build/test-sync.js
cd android
./gradlew assembleRelease
```
Android SDK 36과 JDK 17 이상이 필요합니다. `android/app/src/main/assets/`는 `ui.mjs`가 만드는 파일이므로 직접 고치지 마세요.
