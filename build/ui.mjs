import fs from 'fs';
const old=fs.readFileSync(new URL('./design.mjs',import.meta.url),'utf8');
const I=eval('('+old.match(/const I=(\{[\s\S]*?\});/)[1]+')');
Object.assign(I,{run:'M14 6 A1.8 1.8 0 1 0 14 2.4 A1.8 1.8 0 0 0 14 6 M7 10 L11 7.5 L14.5 9.5 L13 14 L16.5 16.5 L16 21 M13 14 L9 16 L5.5 20 M14.5 9.5 L18.5 11.5',desk:'M4 5 H20 V15 H4 Z M9 19 H15 M12 15 V19',sheet:'M5 4 H19 V20 H5 Z M5 9.5 H19 M5 14.5 H19 M11 4 V20'});
const css0=old.match(/const css=`([\s\S]*?)`;/)[1].replace('${ink}','#10231F').replace('body{margin:0}','');
const ink='#10231F',sub='#40544F';
const ic=(k,s=24,w=1.8)=>`<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" style="display:block;flex:none"><path d="${I[k]}"></path></svg>`;
const icv=(p,s=27,w=1.7)=>`<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="{{ ${p} }}"></path></svg>`;
const drop=(k,cls)=>`<svg aria-hidden="true" class="${cls}" viewBox="-150 -150 300 300"><path d="{{ ${k}.d }}" transform="translate(0 16) scale(0.98)" fill="{{ ${k}.dark }}" opacity="0.22" filter="url(#soft)"></path><path d="{{ ${k}.d }}" fill="{{ ${k}.c }}"></path><path d="{{ ${k}.d }}" fill="url(#lit)"></path><path d="{{ ${k}.d }}" fill="url(#low)"></path><path d="{{ ${k}.d }}" transform="scale(0.965)" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="2.5"></path></svg>`;
const urgent=`<button type="button" class="g urgent" onClick="{{ goAlert }}">${ic('alert',20,2)}급할 때</button>`;
const round=(k,f,l)=>`<button type="button" class="g round" onClick="{{ ${f} }}" aria-label="${l}">${ic(k,22,2)}</button>`;
const cta=(t,f)=>`<button type="button" class="d cta" onClick="{{ ${f} }}">${t}</button>`;
const card=(x,c='')=>`<section class="g card ${c}">${x}</section>`;
const If=(k,x)=>`<sc-if value="{{ ${k} }}">${x}</sc-if>`;
const For=(l,a,x)=>`<sc-for list="{{ ${l} }}" as="${a}">${x}</sc-for>`;
const Row=(t,l,a,x)=>x.replace('<'+t,`<${t} data-for="${l}" data-as="${a}"`);
const pills=l=>`<div class="pills">${For(l,'c',`<button type="button" class="pill {{ c.cls }}" onClick="{{ c.pick }}" aria-pressed="{{ c.on }}">{{ c.t }}</button>`)}</div>`;
const head=(t,pre='')=>`<div class="head"><div>${pre}<h1>${t}</h1></div>${urgent}</div>`;
const field=(id,label,attrs)=>`<div class="field"><label for="${id}">${label}</label><input id="${id}" onInput="{{ typing }}" ${attrs}></div>`;
const lane=(t,l,n)=>card(`<div class="between"><h2>{{ ${t} }}</h2><span class="sub">{{ ${n} }}</span></div><div class="lane">${For(l,'d',`<div class="dot">${If('d.has',drop('d','fill'))}${If('d.none','<span class="ghost"></span>')}<b>{{ d.n }}</b></div>`)}</div>`);

const tpl=`
<svg aria-hidden="true" width="0" height="0" style="position:absolute"><defs><radialGradient id="lit" cx="0.32" cy="0.2" r="0.62"><stop offset="0" stop-color="#fff" stop-opacity="0.95"></stop><stop offset="0.35" stop-color="#fff" stop-opacity="0.35"></stop><stop offset="1" stop-color="#fff" stop-opacity="0"></stop></radialGradient><radialGradient id="low" cx="0.7" cy="0.92" r="0.5"><stop offset="0" stop-color="#fff" stop-opacity="0.6"></stop><stop offset="1" stop-color="#fff" stop-opacity="0"></stop></radialGradient><filter id="soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="13"></feGaussianBlur></filter></defs></svg>
<div class="wall" aria-hidden="true" style="background:{{ wall }}"></div>
<div class="phone">
${If('isStart',`<main class="full s"><div class="lead"><h1>무엇이 불편하세요?</h1><p class="sub">고른 것에 맞춰 물어볼게요. 언제든 바꿀 수 있어요.</p></div>
<div class="tiles">${For('packs','c',`<button type="button" class="tile {{ c.cls }}" onClick="{{ c.pick }}" aria-pressed="{{ c.on }}">${icv('c.i',32,1.6)}<b>{{ c.t }}</b><span>{{ c.d }}</span></button>`)}</div><p class="sub mid push">{{ packNote }}</p>${cta('{{ startBtn }}','begin')}</main>`)}

${If('isHome',`<main class="scroll s">${head('{{ hello }}','<p class="sub">{{ dateText }}</p>')}
${If('relog','<button type="button" class="g wait" onClick="{{ link }}">{{ linkText }}</button>')}
${If('pending','<p class="g wait" role="status">{{ pendingText }}</p>')}
<button type="button" class="g hero" onClick="{{ goCheck }}"><span class="heroDrop {{ heroCls }}">${drop('mini','fill')}</span><span class="heroText"><span class="heroTitle">{{ cardTitle }}</span><span class="sub">{{ cardSub }}</span><span class="d heroBtn">{{ cardBtn }}</span></span></button>
${card(`<div class="between"><h2>이번 주</h2><span class="sub">{{ weekNote }}</span></div><div class="week">${For('week','d',`<div><b>{{ d.n }}</b><span class="bar" style="height:{{ d.h }};background:{{ d.bg }};border:{{ d.bd }};box-shadow:{{ d.sh }}"></span><span class="{{ d.cls }}">{{ d.t }}</span></div>`)}</div>`)}
<div class="two"><button type="button" class="g mini" onClick="{{ goExp }}"><span class="sub">{{ expTop }}</span><b>{{ expName }}</b><span class="days">${For('days','d','<span style="background:{{ d.bg }}"></span>')}</span></button><button type="button" class="g mini" onClick="{{ goRec }}"><span class="sub">다음 검사</span><b>{{ nextName }}</b><strong>{{ nextWhen }}</strong></button></div></main>`)}

${If('isCheck',`<main class="full check"><div class="between">${round('x','goHome','닫기')}${urgent}</div><h1 class="mid">{{ ask }}</h1>
<div class="stage"><div class="shape">${drop('big','fill')}<b>{{ num }}</b></div></div><p class="word" aria-live="polite">{{ word }}</p>
<div class="g track"><div class="ticks" aria-hidden="true">${For('ticks','t','<span></span>')}</div><label for="lv" class="hide">불편한 정도</label><input id="lv" class="r" type="range" min="0" max="10" step="0.1" value="{{ level }}" onInput="{{ slide }}" aria-valuetext="{{ say }}"></div>
<div class="between ends sub"><span>편안해요</span><span>견딜 수 없어요</span></div>
${If('askArm',`<div class="between arm"><span>{{ armAsk }}</span>${pills('arms')}</div>`)}<div class="gap"></div>${cta('{{ checkBtn }}','next')}</main>`)}

${If('isDetail',`<main class="scroll s detail"><div class="between">${round('back','goCheck','뒤로')}<div class="badge">${drop('big','fill')}<b>{{ num }}</b></div></div><h1 class="in">조금만 더 알려주세요</h1>
${If('askSpots',card(`<h2>어디가 불편해요?</h2>${pills('spots')}`))}
${If('askActs',card(`<h2>조금 전에 뭐 하셨어요?</h2><div class="acts">${For('acts','c',`<button type="button" class="act {{ c.cls }}" onClick="{{ c.pick }}" aria-pressed="{{ c.on }}">${icv('c.i')}{{ c.t }}</button>`)}</div>`)+card(`<h2>뭐가 도움이 됐어요?</h2>${pills('helps')}`))}
${For('extras','q',card(`<h2>{{ q.t }}</h2><div class="pills">${For('q.opts','c','<button type="button" class="pill {{ c.cls }}" onClick="{{ c.pick }}" aria-pressed="{{ c.on }}">{{ c.t }}</button>')}</div>`))}
${card(field('memo','남길 말','placeholder="안 써도 돼요" maxlength="300" value="{{ memo }}"'))}</main><div class="dock">${cta('저장하기','save')}</div>`)}

${If('isSaved',`<main class="full center"><div class="big">${drop('calm','fill')}<span>${ic('check',84,2)}</span></div><h1>{{ savedTitle }}</h1><p class="sub">{{ savedSub }}</p>
${If('severe',`<button type="button" class="severe" onClick="{{ goAlert }}">${ic('alert',26,2)}<span><b>많이 힘드시면 확인하세요</b>119가 필요한 증상 보기</span></button>`)}
<div class="push wide">${cta('홈으로','goHome')}<button type="button" class="plain" onClick="{{ undo }}">방금 기록 취소</button></div></main>`)}

${If('isExp',`<main class="scroll s">${head('{{ expHead }}')}
${If('expOn',lane('expA','laneA','cntA')+lane('expB','laneB','cntB')+card('<h2>{{ resT }}</h2><p class="sub">{{ resD }}</p>')+`${If('expLive',card('<p class="sub">오늘 밤 할 일</p><p class="do">{{ tonight }}</p>'))}<button type="button" class="g second" onClick="{{ stopExp }}">{{ stopText }}</button>`)}
${If('expOff',card(`<p class="sub">하룻밤씩 번갈아 해보고 다음 날 아침을 비교해요. 14일 동안 해요.</p>${field('xt','무엇을 바꿔볼까요?','placeholder="베개" maxlength="20" value="{{ f.xt }}"')}${field('xa','해볼 것','placeholder="높임" maxlength="12" value="{{ f.xa }}"')}${field('xb','평소에는','placeholder="평소대로" maxlength="12" value="{{ f.xb }}"')}<p class="err" role="alert">{{ err }}</p>`)+cta('오늘 밤부터 시작','newExp'))}
<p class="sub in">약을 바꾸거나 끊는 실험은 하지 마세요. 먼저 의사와 상의하세요.</p></main>`)}

${If('isVisit',`<main class="scroll s">${head('선생님께<br>이렇게 말하세요')}<div class="depts s">${For('depts','c','<button type="button" class="pill {{ c.cls }}" onClick="{{ c.pick }}" aria-pressed="{{ c.on }}">{{ c.t }}</button>')}</div>
${card(`<div class="lines">${For('lines','l','<p>{{ l }}</p>')}</div>`)}
${card(`<div class="between"><h2>지난 30일</h2><span class="sub">{{ monthNote }}</span></div><div class="month" role="img" aria-label="지난 30일 하루 최고 점수">${For('month','d','<span style="height:{{ d.h }};background:{{ d.bg }}"></span>')}</div><div class="between sub"><span>{{ from }}</span><span>오늘</span></div>`)}
${cta('{{ copyText }}','copy')}<button type="button" class="g second" onClick="{{ goPrint }}">종이 한 장으로 뽑기</button></main>`)}

${If('isRec',`<main class="scroll s">${head('검사 기록')}
${For('clash','k',card(`<p class="sub">{{ k.t }}</p><div class="two">${For('k.vals','v','<button type="button" class="c val" onClick="{{ v.pick }}"><span>{{ v.src }}</span><strong>{{ v.v }}</strong></button>')}</div><p>맞는 쪽을 눌러주세요.</p>`))}
${card(`<h2>다시 받을 검사</h2>${For('todos','x','<div class="row"><b>{{ x.when }}</b><span><span>{{ x.t }}</span><small>{{ x.d }}</small></span><button type="button" class="c small" onClick="{{ x.done }}">받았어요</button></div>')}${If('noTodo','<p class="sub">아직 없어요. 결과지에 “3개월 뒤 재검” 같은 말이 있으면 적어두세요.</p>')}<button type="button" class="c add" onClick="{{ goTodo }}">검사 일정 적기</button>`)}
${card(`<h2>검사 결과</h2>${For('labs','x','<div class="row"><b>{{ x.when }}</b><span><span>{{ x.t }}</span><small>{{ x.d }}</small></span><strong>{{ x.v }}</strong></div>')}${If('noLab','<p class="sub">아직 없어요.</p>')}<button type="button" class="c add" onClick="{{ goLab }}">검사 결과 적기</button>`)}
${If('unlinked',card('<h2>구글 시트에 보관하기</h2><p class="sub">휴대폰을 바꿔도 기록이 남아요. 이 앱이 만든 시트만 볼 수 있어요.</p><button type="button" class="d add" onClick="{{ link }}">{{ linkText }}</button>'))}${If('linked','<a class="g second" href="{{ sheet }}">내 구글 시트 열기</a>')}<button type="button" class="g second" onClick="{{ goRules }}">질문과 알림 설정</button>${If('linked','<button type="button" class="plain" onClick="{{ unlink }}">구글 시트 연결 끊기</button>')}</main>`)}

${If('isLab',`<main class="full s form">${round('back','goRec','뒤로')}<h1 class="in">검사 결과 적기</h1>${card(field('li','검사 이름','placeholder="총콜레스테롤" maxlength="40" value="{{ f.li }}"')+field('lv2','결과','placeholder="188" maxlength="40" value="{{ f.lv2 }}"')+field('lu','단위','placeholder="mg/dL (없으면 비워두세요)" maxlength="20" value="{{ f.lu }}"')+field('ld','검사한 날','type="date" value="{{ f.ld }}"')+`<h2>어디서 보고 적나요?</h2>${pills('srcs')}<p class="err" role="alert">{{ err }}</p>`)}<div class="push">${cta('저장하기','addLab')}</div></main>`)}
${If('isTodo',`<main class="full s form">${round('back','goRec','뒤로')}<h1 class="in">검사 일정 적기</h1>${card(field('tt','받을 검사','placeholder="간 수치 혈액검사" maxlength="40" value="{{ f.tt }}"')+field('td','언제쯤','type="date" value="{{ f.td }}"')+field('tn','이유','placeholder="10월 검진에서 3개월 뒤 권고" maxlength="60" value="{{ f.tn }}"')+'<p class="err" role="alert">{{ err }}</p>')}<div class="push">${cta('저장하기','addTodo')}</div></main>`)}

${If('isRules',`<main class="scroll s">${round('back','goRec','뒤로')}<h1 class="in">언제 무엇을<br>물어볼까요?</h1>
${card('<div class="rule"><span>불편함이</span><select class="c" aria-label="기준 점수" onChange="{{ setMin }}">'+Row('option','mins','o','<option value="{{ o.v }}" selected="{{ o.on }}">{{ o.t }}</option>')+'</select><span>이상이면</span><select class="c" aria-label="물어볼 것" onChange="{{ setDet }}">'+Row('option','dets','o','<option value="{{ o.v }}" selected="{{ o.on }}">{{ o.t }}</option>')+'</select><span>묻기</span></div>')}
${card('<div class="rule"><select class="c" aria-label="시간대" onChange="{{ setXs }}">'+Row('option','xss','o','<option value="{{ o.v }}" selected="{{ o.on }}">{{ o.t }}</option>')+'</select><span>에는</span><select class="c" aria-label="추가 질문" onChange="{{ setX }}">'+Row('option','xs','o','<option value="{{ o.v }}" selected="{{ o.on }}">{{ o.t }}</option>')+'</select><span>도 묻기</span></div>')}
${card(field('own','내 질문 하나 더 (예, 아니요로 답해요)','placeholder="물을 1리터 넘게 마셨나요?" maxlength="40" value="{{ f.own }}"'))}
${card(`<div class="between"><div><h2>기록 알림</h2><p class="sub">이미 적었으면 울리지 않아요</p></div>${pills('rem')}</div>${If('remOn','<div class="two times">'+field('ram','아침','type="time" value="{{ f.ram }}"')+field('rpm','밤','type="time" value="{{ f.rpm }}"')+'</div>')}`)}
<section class="always">${ic('alert',26,2)}<div><h2>급할 때 안내는 항상 켜져 있어요</h2><p class="sub">설정으로 끌 수 없어요.</p></div></section>
<button type="button" class="g second" onClick="{{ goStart }}">불편한 곳 다시 고르기</button></main><div class="dock">${cta('저장하기','saveRules')}</div>`)}
${If('hasTabs',`<nav class="g t tabs" aria-label="주 메뉴">${For('tabs','t',`<button type="button" class="{{ t.cls }}" onClick="{{ t.go }}" aria-label="{{ t.t }}">${icv('t.i',24,1.9)}<span>{{ t.l }}</span></button>`)}</nav>`)}
</div>
${If('isAlert',`<main class="alert"><div class="alertIn"><button type="button" class="round grey" onClick="{{ goBack }}" aria-label="닫기">${ic('x',22,2)}</button><h1>하나라도 해당하면<br>바로 전화하세요</h1><ul>${['쥐어짜거나 찢는 듯한 가슴 통증','팔, 턱, 등으로 퍼지는 통증과 식은땀','쉬어도 말하기 힘들 만큼 숨이 참','실신했거나 입술이 파래짐','피를 토하거나 기침에 피, 검은 변'].map(t=>`<li>${t}</li>`).join('')}</ul><a class="call" href="tel:119" target="_top">${ic('phone',28,2)}119 전화하기</a><section class="push"><h2>이럴 땐 며칠 안에 병원으로</h2><p class="sub">갑자기 삼키기 어려움, 이유 없는 체중 감소, 고열과 누런 가래, 몸 한쪽 띠 모양 물집</p></section></div></main>`)}
${If('toast','<p class="toast d" role="status">{{ toast }}</p>')}
${If('isPrint',`<div class="paper"><div class="noprint between"><button type="button" class="c small" onClick="{{ goVisit }}">뒤로</button><button type="button" class="d small" onClick="{{ print }}">인쇄 또는 PDF로 저장</button></div>
<div class="between"><b>{{ pTitle }}</b><span class="sub">{{ pRange }}</span></div><section class="tint"><h1>{{ pHead }}</h1></section>
<section><h2>하루 중 가장 불편했던 점수</h2><div class="pbars">${For('month','d','<span><i>{{ d.n }}</i><span style="height:{{ d.h2 }};background:{{ d.bg }}"></span></span>')}</div><div class="between sub"><span>{{ from }}</span><span>오늘</span></div><p class="sub">0은 편안함, 10은 견딜 수 없음. 회색 선은 기록하지 않은 날({{ pMiss }}일).</p></section>
<div class="ptwo"><section><h2>불편할 때 함께 적은 상황</h2><table><thead><tr><th scope="col">상황</th><th scope="col">횟수</th><th scope="col">평균</th></tr></thead><tbody>${Row('tr','pActs','r','<tr><th scope="row">{{ r.t }}</th><td>{{ r.n }}</td><td>{{ r.a }}</td></tr>')}</tbody></table></section><section><h2>도움이 됐다고 적은 것</h2><table><thead><tr><th scope="col">방법</th><th scope="col">횟수</th></tr></thead><tbody>${Row('tr','pHelps','r','<tr><th scope="row">{{ r.t }}</th><td>{{ r.n }}</td></tr>')}</tbody></table></section></div>
<section><h2>검사 결과</h2><table><thead><tr><th scope="col">검사</th><th scope="col">결과</th><th scope="col">검사일</th></tr></thead><tbody>${Row('tr','pLabs','r','<tr><th scope="row">{{ r.t }}</th><td>{{ r.v }}</td><td>{{ r.d }}</td></tr>')}</tbody></table></section>
<section><h2>최근 메모</h2>${For('pMemos','m','<p>{{ m }}</p>')}</section><p class="sub">환자가 직접 적은 기록을 모은 것으로, 진단이 아닙니다.</p></div>`)}`;

const css=`${css0}
*{box-sizing:border-box}html,body{margin:0;height:100%;overflow-x:clip}
body{color:${ink};font:16px/1.5 sans-serif;-webkit-user-select:none;user-select:none;overscroll-behavior:none;word-break:keep-all;background:#EDF7F8;-webkit-text-size-adjust:100%}
button,input,select{font:inherit;color:inherit}input{-webkit-user-select:text;user-select:text}button{border:0;margin:0;cursor:pointer;text-align:left;-webkit-tap-highlight-color:transparent}button:active{transform:scale(.98)}
h1,h2,p,ul{margin:0}h1{font-size:28px;line-height:1.32;font-weight:700;letter-spacing:-.035em}h2{font-size:17px;font-weight:700;letter-spacing:-.02em}
b{font-weight:700}.sub{font-size:14px;color:${sub}}.mid{text-align:center}.hide{position:absolute;width:1px;height:1px;overflow:hidden}
.wall{position:fixed;inset:0}.phone{position:fixed;inset:0;max-width:460px;margin:0 auto}
.fill{position:absolute;inset:0;width:100%;height:100%;display:block;overflow:visible}
.full,.scroll{position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;display:flex;flex-direction:column;padding:calc(20px + var(--st,0px)) 18px calc(28px + var(--sb,0px))}
.scroll{gap:14px;padding-bottom:calc(122px + var(--sb,0px))}.form{gap:14px}.center{align-items:center;text-align:center}.center .sub{font-size:16px;margin-top:12px}.center h1{margin-top:34px}
.scroll>*,.form>*,.full>*{flex-shrink:0}.push{margin-top:auto}.wide{width:100%}.in{padding:0 4px}
.between{display:flex;justify-content:space-between;align-items:center;gap:12px}.head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding:0 0 4px 4px}.head p{font-size:15px}
.round{width:46px;height:46px;border-radius:23px;display:flex;align-items:center;justify-content:center;padding:0}.urgent{height:46px;flex:none;padding:0 16px 0 13px;border-radius:23px;display:flex;align-items:center;gap:6px;color:#A31F16;font-size:15px;font-weight:700}
.cta{width:100%;height:60px;border-radius:30px;color:#fff;font-size:18px;font-weight:700;text-align:center}.second{min-height:50px;border-radius:25px;font-weight:700;color:${ink};display:flex;align-items:center;justify-content:center;text-decoration:none}.plain{width:100%;height:50px;background:transparent;text-align:center;color:${sub};margin-top:4px}
.card{border-radius:28px;padding:20px}.card>.pills,.acts{margin-top:12px}.pills{display:flex;flex-wrap:wrap;gap:7px}.pill{min-height:44px;min-width:40px;flex:none;padding:0 13px;border-radius:22px;font-size:15px;font-weight:500;text-align:center}.pill.d,.act.d,.tile.d{color:#fff}
.acts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.act{height:86px;padding:0;border-radius:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;font-size:15px;font-weight:500}
.lead{padding:20px 4px 20px}.lead h1{font-size:30px}.lead p{font-size:16px;margin-top:6px}.tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:18px}.tile{height:min(148px,19vh);min-height:116px;border-radius:28px;padding:16px 18px;display:flex;flex-direction:column}.tile b{margin-top:auto;font-size:18px;letter-spacing:-.02em}.tile span{font-size:14px}.tile~*{margin:0}.push.mid{padding-bottom:14px}
.toast.d{background:#17352F}.toast{position:fixed;left:18px;right:18px;top:calc(14px + var(--st,0px));max-width:424px;margin:0 auto;padding:14px 20px;border-radius:24px;color:#fff;font-size:15px;font-weight:500;z-index:9}.add.d{color:#fff}.times{margin:14px 0 0!important}.times .field{margin:0}button.wait{min-height:48px;font-weight:700}
.wait{padding:10px 16px;border-radius:20px;font-size:15px;font-weight:500}
.hero{position:relative;overflow:hidden;height:212px;border-radius:34px;padding:24px}.heroDrop{position:absolute;right:-34px;top:-2px;width:216px;height:216px}.heroDrop.has{right:-78px}.heroText{position:relative;display:flex;flex-direction:column;height:100%}.heroTitle{font-size:23px;line-height:1.35;font-weight:700;letter-spacing:-.03em;white-space:pre-line}.heroText .sub{margin-top:6px;font-size:15px}.heroBtn{margin-top:auto;align-self:flex-start;height:46px;padding:0 20px;border-radius:23px;display:flex;align-items:center;color:#fff;font-weight:700}
.week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));height:154px;margin-top:10px}.week>div{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px;font-size:14px}.bar{width:26px;border-radius:13px}.now{font-weight:700}
.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.mini{border-radius:28px;padding:17px 18px;min-height:118px;display:flex;flex-direction:column}.mini b{font-size:17px;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mini strong{font-size:24px;letter-spacing:-.03em;margin-top:auto;line-height:1.3}.days{display:flex;gap:3px;margin-top:auto;padding-bottom:6px}.days span{flex:1;height:8px;border-radius:4px}
.scroll>.round,.form>.round{align-self:flex-start}.check h1{font-size:26px;margin-top:16px}.stage{flex:1 1 200px!important;min-height:180px;display:flex;align-items:center;justify-content:center}.shape{position:relative;width:min(306px,36vh);aspect-ratio:1;display:flex;align-items:center;justify-content:center}.shape b{position:relative;font-size:min(92px,11vh);line-height:1;letter-spacing:-.06em}.word{text-align:center;font-size:21px;font-weight:700;letter-spacing:-.03em;margin-bottom:14px}
.track{position:relative;height:68px;border-radius:34px}.track .r{position:absolute;left:5px;top:5px;width:calc(100% - 10px);height:58px;margin:0;touch-action:pan-y}.ticks{position:absolute;inset:0 34px;display:flex;align-items:center;justify-content:space-between}.ticks span{width:6px;height:6px;margin:0 -3px;border-radius:3px;background:rgba(16,35,31,.28)}.ends{padding:8px 14px 0}.arm{margin:14px 4px 0;font-weight:500}.gap{height:16px}
.badge{position:relative;width:74px;height:74px;display:flex;align-items:center;justify-content:center;font-size:24px}.badge b{position:relative}.dock{position:absolute;left:18px;right:18px;bottom:calc(26px + var(--sb,0px))}.detail h1{font-size:26px}
.big{position:relative;width:210px;height:210px;margin-top:9vh;display:flex;align-items:center;justify-content:center}.big span{position:relative}.severe{margin-top:24px;width:100%;border-radius:26px;background:#fff;color:#A31F16;padding:15px 18px;display:flex;align-items:center;gap:14px;font-size:15px}.severe b{display:block;font-size:17px}
.lane{display:flex;justify-content:space-between;margin-top:14px}.dot{position:relative;width:58px;height:58px;display:flex;align-items:center;justify-content:center;font-size:19px}.dot b{position:relative}.ghost{position:absolute;inset:7px;border-radius:50%;border:2px dashed rgba(16,35,31,.28)}.do{font-size:21px;font-weight:700;letter-spacing:-.03em}.card p.sub{font-size:15px;margin-top:4px}
.field{margin-top:14px}.field:first-child{margin-top:0}.field+h2{margin-top:18px}.field label{display:block;font-size:15px;font-weight:700;margin-bottom:6px}.field input{width:100%;height:50px;border:1px solid rgba(16,35,31,.45);border-radius:18px;padding:0 15px;background:rgba(255,255,255,.75);-webkit-appearance:none;appearance:none}.field input::placeholder{color:#5A6C67}.field input:focus,select:focus{outline:2.5px solid ${ink};outline-offset:1px}button:focus-visible,a:focus-visible{outline:2.5px solid ${ink};outline-offset:2px}
.err{color:#A31F16;font-size:15px;font-weight:500}.err:not(:empty){margin-top:10px}
.depts{margin:0 -18px;padding:4px 18px;display:flex;gap:8px;overflow-x:auto}.lines{display:flex;flex-direction:column;gap:12px;font-size:21px;line-height:1.42;font-weight:700;letter-spacing:-.035em}.month{height:92px;margin:14px 0 8px;display:flex;align-items:flex-end;gap:3px}.month span{flex:1;border-radius:5px}
.card .two{margin:12px 0}.val{border-radius:22px;padding:14px 16px;font-size:14px}.val strong{display:block;font-size:32px;line-height:1.3;letter-spacing:-.04em;overflow-wrap:anywhere}.row{display:flex;align-items:center;gap:12px;min-height:58px;border-top:1px solid rgba(16,35,31,.1);padding:7px 0}h2+.row{margin-top:10px}.row>b{width:52px;flex:none}.row>span{flex:1;min-width:0}.row span span,.row small{display:block;overflow-wrap:anywhere}.row small{font-size:14px;color:${sub}}.small{min-height:44px;padding:0 15px;border-radius:22px;font-size:15px;font-weight:500;flex:none}.small.d{color:#fff}.add{width:100%;min-height:46px;border-radius:23px;text-align:center;font-weight:700;margin-top:12px}
.rule{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:18px;font-weight:500}.rule select{font-size:17px;font-weight:700;height:46px;padding:0 12px;border:0;border-radius:23px}.always{border-radius:28px;padding:18px 20px;background:#fff;display:flex;gap:14px;color:#A31F16}
.tabs{position:absolute;left:16px;right:16px;bottom:calc(20px + var(--sb,0px));height:70px;border-radius:35px;display:flex;align-items:center;padding:0 5px}.tabs button{flex:1;height:60px;padding:0;border-radius:30px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:12px;font-weight:500;color:${sub}}.tabs button:not(.on):not(.d){background:transparent}.tabs .on{color:${ink};font-weight:700}.tabs .d{color:#fff;font-weight:700}
.alert{position:fixed;inset:0;background:#fff;overflow-y:auto}.alertIn{max-width:460px;min-height:100%;margin:0 auto;padding:calc(20px + var(--st,0px)) 20px calc(28px + var(--sb,0px));display:flex;flex-direction:column}.grey{background:#F0F2F1}.alert h1{color:#A31F16;margin:18px 0 12px}.alert ul{padding:0;list-style:none;font-size:17px;font-weight:500}.alert li{padding:12px 0;border-bottom:1px solid #E3E7E5}.call{margin:20px 0;height:76px;flex:none;border-radius:38px;background:#C2261B;color:#fff;display:flex;align-items:center;justify-content:center;gap:12px;font-size:24px;font-weight:700;text-decoration:none}.alert .sub{font-size:15px;margin-top:4px}
.paper{position:absolute;inset:0;overflow-y:auto;background:#fff;padding:24px max(20px,calc(50vw - 341px)) 40px;display:flex;flex-direction:column;gap:22px}.paper>*{flex-shrink:0}.paper h2{font-size:18px;margin-bottom:10px}.tint{background:#E6F5F3;border-radius:26px;padding:22px 26px}.tint h1{white-space:pre-line}.pbars{height:150px;display:flex;align-items:flex-end;gap:3px;margin-bottom:6px}.pbars>span{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%}.pbars i{font-style:normal;font-size:13px;font-weight:700}.pbars span span{width:100%;border-radius:5px}.ptwo{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:22px 36px}.paper table{width:100%;border-collapse:collapse}.paper th,.paper td{padding:7px 0;border-bottom:1px solid #DCE5E3;text-align:right;font-weight:400}.paper th:first-child{text-align:left}.paper tbody th{font-weight:500}.paper thead th{font-size:14px;color:${sub};border-bottom:1.5px solid ${ink}}
@media print{@page{size:A4;margin:14mm}html,body{height:auto;background:#fff}.wall,.phone,.noprint{display:none!important}.paper{position:static;padding:0;overflow:visible;gap:18px}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}section{break-inside:avoid}}
@media (prefers-reduced-motion:reduce){button:active{transform:none}}`;

const app=fs.readFileSync(new URL('./app.js',import.meta.url),'utf8').replace('/*ICONS*/',JSON.stringify(I));
const T=tpl.replace(/ on(Click|Input|Change)="/g,' data-on$1="');
const html=(pre,csp)=>`<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${csp}<title>케어로그</title>
<link rel="stylesheet" href="app.css">
</head>
<body>
<template id="tpl">${T}</template>
<div id="root"></div>
${pre}<script src="sync.js"></script>
<script src="app.js"></script>
</body>
</html>
`;
const out='android/app/src/main/assets/';
fs.writeFileSync(out+'index.html',html('',`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src https://sheets.googleapis.com https://www.googleapis.com">\n`));
fs.writeFileSync(out+'app.css',css);fs.writeFileSync(out+'app.js',app);fs.copyFileSync('build/sync.js',out+'sync.js');
