import fs from 'fs';
const ink='#10231F', sub='#40544F', F="'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif";
const b=`font: inherit; color: ${ink}; border: 0; margin: 0; cursor: pointer; text-align: left;`;
const I={wind:'M3 9 H13 A2.5 2.5 0 1 0 10.5 6.5 M3 13 H18 A2.5 2.5 0 1 1 15.5 15.5 M3 17 H10',moon:'M19 14.5 A8 8 0 1 1 9.5 5 A6.5 6.5 0 0 0 19 14.5 Z',flame:'M12 3 C13 7 17.5 9 17.5 14 A5.5 5.5 0 0 1 6.5 14 C6.5 11.5 8 10 9 8.5 C9.5 10 10.5 10.5 11 10.5 C12 8.5 11.5 5.5 12 3 Z',home:'M4 11 L12 4 L20 11 V19 A1 1 0 0 1 19 20 H15 V14 H9 V20 H5 A1 1 0 0 1 4 19 Z',flask:'M9 4 H15 M10 4 V10 L5 18 A1.5 1.5 0 0 0 6.4 20 H17.6 A1.5 1.5 0 0 0 19 18 L14 10 V4 M7.5 15 H16.5',doc:'M7 4 H14 L18 8 V20 H7 Z M10 12 H15 M10 16 H15',box:'M4 8 H20 V19 A1 1 0 0 1 19 20 H5 A1 1 0 0 1 4 19 Z M4 8 L6 4 H18 L20 8 M10 12 H14',plus:'M12 5 V19 M5 12 H19',x:'M6 6 L18 18 M18 6 L6 18',back:'M14.5 5 L7.5 12 L14.5 19',go:'M9.5 5 L16.5 12 L9.5 19',phone:'M6 4 H9.5 L11 8.5 L8.8 10.2 A11 11 0 0 0 13.8 15.2 L15.5 13 L20 14.5 V18 A2 2 0 0 1 18 20 A14 14 0 0 1 4 6 A2 2 0 0 1 6 4 Z',check:'M5 12.5 L10 17.5 L19 7.5',alert:'M12 4 L21 19.5 H3 Z M12 10 V14 M12 16.8 V17',meal:'M7 4 V20 M4.5 4 V8 A2.5 2.5 0 0 0 9.5 8 V4 M17 20 V4 C14.5 5.5 14 9 14 13 H17',lie:'M3 6 V19 M3 15 H21 V19 M21 15 V13 A3 3 0 0 0 18 10 H11 V15 M7 12 A1.6 1.6 0 1 0 7 8.8 A1.6 1.6 0 0 0 7 12',cup:'M5 9 H16 V15 A4 4 0 0 1 12 19 H9 A4 4 0 0 1 5 15 Z M16 10.5 H17.5 A2.2 2.2 0 0 1 17.5 15 H16 M8.5 3.5 V6 M12.5 3.5 V6',wine:'M7 4 H17 C17 9.5 15.5 12.5 12 12.5 C8.5 12.5 7 9.5 7 4 Z M12 12.5 V20 M8.5 20 H15.5',bend:'M7 20 V12 A4 4 0 0 1 11 8 H15 M11 20 V13 M18 10 A2 2 0 1 0 18 6 A2 2 0 0 0 18 10',bolt:'M13 3 L6 13.5 H11.5 L10.5 21 L18 10 H12.5 Z',pill:'M8 20 A4.2 4.2 0 0 1 4 12.8 L11.2 5.6 A4.2 4.2 0 0 1 18.4 12.8 L11.2 19 A4.2 4.2 0 0 1 8 20 Z M8 9 L14.8 16'};
const ic=(k,s=24,w=1.8)=>`<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" style="display: block; flex: none"><path d="${I[k]}"></path></svg>`;
const round=(k,fn,label)=>`<button type="button" class="g" onClick="{{ ${fn} }}" aria-label="${label}" style="${b} width: 46px; height: 46px; border-radius: 23px; display: flex; align-items: center; justify-content: center">${ic(k,22,2)}</button>`;
const urgent=`<button type="button" class="g" onClick="{{ goAlert }}" style="${b} height: 46px; padding: 0 16px 0 13px; border-radius: 23px; display: flex; align-items: center; gap: 6px; color: #A31F16; font-size: 15px; font-weight: 700">${ic('alert',20,2)}급할 때</button>`;
const cta=(t,fn)=>`<button type="button" class="d" onClick="{{ ${fn} }}" style="${b} width: 100%; height: 60px; flex: none; border-radius: 30px; color: #FFFFFF; font-size: 18px; font-weight: 700; text-align: center">${t}</button>`;
const drop=(k,s,extra='')=>`<svg aria-hidden="true" width="${s}" height="${s}" viewBox="-150 -150 300 300" style="display: block; overflow: visible; ${extra}">
<path d="{{ ${k}.d }}" transform="translate(0 16) scale(0.98)" fill="{{ ${k}.dark }}" opacity="0.22" filter="url(#soft)"></path>
<path d="{{ ${k}.d }}" fill="{{ ${k}.c }}"></path><path d="{{ ${k}.d }}" fill="url(#lit)"></path><path d="{{ ${k}.d }}" fill="url(#low)"></path>
<path d="{{ ${k}.d }}" transform="scale(0.965)" fill="none" stroke="#FFFFFF" stroke-opacity="0.75" stroke-width="2.5"></path></svg>`;
const defs=`<svg aria-hidden="true" width="0" height="0" style="position: absolute"><defs><radialGradient id="lit" cx="0.32" cy="0.2" r="0.62"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.95"></stop><stop offset="0.35" stop-color="#FFFFFF" stop-opacity="0.35"></stop><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"></stop></radialGradient><radialGradient id="low" cx="0.7" cy="0.92" r="0.5"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.6"></stop><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"></stop></radialGradient><filter id="soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="13"></feGaussianBlur></filter></defs></svg>`;
const h1=(t,s=28)=>`<h1 style="margin: 0; font-size: ${s}px; line-height: 1.32; font-weight: 700; letter-spacing: -0.035em">${t}</h1>`;
const h2=t=>`<h2 style="margin: 0; font-size: 17px; font-weight: 700; letter-spacing: -0.02em">${t}</h2>`;
const card=(x,s='')=>`<section class="g" style="border-radius: 28px; padding: 20px; ${s}">${x}</section>`;
const sc=(k,x)=>`<sc-if value="{{ ${k} }}" hint-placeholder-val="{{ ${k==='isHome'} }}">${x}</sc-if>`;
const scroll=(x)=>`<main class="s" style="position: absolute; inset: 0; overflow-y: auto; box-sizing: border-box; padding: 20px 18px 122px; display: flex; flex-direction: column; gap: 14px">${x}</main>`;
const head=(t)=>`<div style="display: flex; justify-content: space-between; align-items: flex-start; padding: 0 2px 4px 4px">${t}${urgent}</div>`;
const pills=(l)=>`<div style="display: flex; flex-wrap: wrap; gap: 7px"><sc-for list="{{ ${l} }}" as="c" hint-placeholder-count="5"><button type="button" class="{{ c.cls }}" onClick="{{ c.pick }}" aria-pressed="{{ c.on }}" style="${b} height: 44px; min-width: 40px; text-align: center; padding: 0 12px; border-radius: 22px; font-size: 15px; font-weight: 500; color: {{ c.fg }}">{{ c.t }}</button></sc-for></div>`;
const pick=(l,o)=>`<select class="c" aria-label="${l}" style="font: inherit; font-size: 17px; font-weight: 700; color: ${ink}; height: 46px; padding: 0 12px; border: 0; border-radius: 23px">${o.map(x=>`<option>${x}</option>`).join('')}</select>`;
const rule=(x)=>card(`<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font-size: 18px; font-weight: 500">${x}</div>`,'padding: 18px');
const line=`border-top: 1px solid rgba(16,35,31,0.1)`;
const li=(a,t,s)=>`<div style="display: flex; align-items: center; gap: 14px; min-height: 54px; ${line}"><span style="width: 48px; font-size: 16px; font-weight: 700">${a}</span><span><span style="display: block; font-size: 16px; font-weight: 500">${t}</span><span style="display: block; font-size: 14px; color: ${sub}">${s}</span></span></div>`;

const body=`${defs}
<div aria-hidden="true" style="position: absolute; inset: 0; background: {{ wall }}"></div>
${sc('isHome',scroll(`
${head(`<div><p style="margin: 0 0 2px; font-size: 15px; color: ${sub}">12월 25일 금요일</p>${h1('{{ hello }}')}</div>`)}
<button type="button" class="g" onClick="{{ goCheck }}" style="${b} position: relative; overflow: hidden; height: 212px; flex: none; border-radius: 34px; padding: 24px">
<span style="position: absolute; right: {{ miniR }}; top: 4px">${drop('mini',216)}</span>
<span style="position: relative; display: flex; flex-direction: column; height: 100%"><span style="font-size: 23px; line-height: 1.35; font-weight: 700; letter-spacing: -0.03em; white-space: pre-line">{{ cardTitle }}</span><span style="margin-top: 6px; font-size: 15px; color: ${sub}">{{ cardSub }}</span><span class="d" style="margin-top: auto; align-self: flex-start; height: 46px; padding: 0 20px; border-radius: 23px; display: flex; align-items: center; color: #FFFFFF; font-size: 16px; font-weight: 700">{{ cardBtn }}</span></span></button>
${card(`<div style="display: flex; justify-content: space-between; align-items: baseline">${h2('이번 주 아침')}<span style="font-size: 14px; color: ${sub}">{{ weekNote }}</span></div>
<div style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); height: 154px; margin-top: 10px"><sc-for list="{{ week }}" as="d" hint-placeholder-count="7"><div style="display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 5px"><span style="font-size: 14px; font-weight: 700">{{ d.n }}</span><span style="width: 26px; height: {{ d.h }}; border-radius: 13px; box-sizing: border-box; background: {{ d.bg }}; border: {{ d.bd }}; box-shadow: {{ d.sh }}"></span><span style="font-size: 14px; color: {{ d.fg }}; font-weight: {{ d.fw }}">{{ d.t }}</span></div></sc-for></div>`,'padding: 18px 18px 16px')}
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">
<button type="button" class="g" onClick="{{ goExp }}" style="${b} border-radius: 28px; padding: 17px 18px; min-height: 118px"><span style="display: block; font-size: 14px; color: ${sub}">실험 7일째</span><span style="display: block; font-size: 17px; font-weight: 700; margin-top: 2px">베개 높이기</span><span style="display: flex; gap: 3px; margin-top: 18px"><sc-for list="{{ days }}" as="d" hint-placeholder-count="14"><span style="flex: 1; height: 8px; border-radius: 4px; background: {{ d.bg }}"></span></sc-for></span></button>
<button type="button" class="g" onClick="{{ goRec }}" style="${b} border-radius: 28px; padding: 17px 18px; min-height: 118px"><span style="display: block; font-size: 14px; color: ${sub}">다음 검사</span><span style="display: block; font-size: 17px; font-weight: 700; margin-top: 2px">간 수치 재검</span><span style="display: block; font-size: 24px; font-weight: 700; letter-spacing: -0.03em; margin-top: 8px">1월</span></button></div>`))}

${sc('isCheck',`<main style="position: absolute; inset: 0; padding: 20px 20px 30px; box-sizing: border-box; display: flex; flex-direction: column">
<div style="display: flex; justify-content: space-between">${round('x','goHome','닫기')}${urgent}</div>
<div style="text-align: center; margin-top: 18px">${h1('지금 속은 어떠세요?',26)}</div>
<div style="flex: 1; min-height: 0; position: relative; display: flex; align-items: center; justify-content: center">${drop('big',306)}<span style="position: absolute; font-size: 92px; line-height: 1; font-weight: 700; letter-spacing: -0.06em">{{ num }}</span></div>
<p aria-live="polite" style="margin: 0 0 16px; text-align: center; font-size: 21px; font-weight: 700; letter-spacing: -0.03em">{{ word }}</p>
<div class="g" style="position: relative; height: 68px; border-radius: 34px; flex: none">
<div aria-hidden="true" style="position: absolute; left: 34px; right: 34px; top: 0; bottom: 0; display: flex; align-items: center; justify-content: space-between"><sc-for list="{{ ticks }}" as="t" hint-placeholder-count="11"><span style="width: 6px; height: 6px; margin: 0 -3px; border-radius: 3px; background: {{ t.bg }}"></span></sc-for></div>
<label for="lv" style="position: absolute; width: 1px; height: 1px; overflow: hidden">불편한 정도</label><input id="lv" class="r" type="range" min="0" max="10" step="0.1" value="{{ level }}" onChange="{{ slide }}" aria-valuetext="{{ say }}" style="position: absolute; left: 5px; top: 5px; width: calc(100% - 10px); height: 58px; margin: 0"></div>
<div style="display: flex; justify-content: space-between; padding: 8px 14px 0; font-size: 14px; color: ${sub}"><span>편안해요</span><span>견딜 수 없어요</span></div>
<div style="display: flex; align-items: center; justify-content: space-between; margin: 18px 4px 16px"><span style="font-size: 16px; font-weight: 500">어젯밤 베개는</span>${pills('arms')}</div>
${cta('{{ checkBtn }}','next')}</main>`)}

${sc('isDetail',`<main class="s" style="position: absolute; inset: 0; overflow-y: auto; padding: 20px 18px 112px; box-sizing: border-box; display: flex; flex-direction: column; gap: 14px">
<div style="display: flex; align-items: center; justify-content: space-between">${round('back','goCheck','뒤로')}<div style="position: relative; width: 74px; height: 74px; display: flex; align-items: center; justify-content: center">${drop('big',74,'position: absolute; inset: 0')}<span style="position: relative; font-size: 24px; font-weight: 700">{{ num }}</span></div></div>
<div style="padding: 0 4px">${h1('조금만 더 알려주세요')}</div>
${card(`${h2('어디가 불편해요?')}<div style="height: 12px"></div>${pills('spots')}`)}
${card(`${h2('조금 전에 뭐 하셨어요?')}<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: 12px"><sc-for list="{{ acts }}" as="c" hint-placeholder-count="6"><button type="button" class="{{ c.cls }}" onClick="{{ c.pick }}" aria-pressed="{{ c.on }}" style="${b} height: 86px; border-radius: 22px; color: {{ c.fg }}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 7px; font-size: 15px; font-weight: 500"><svg aria-hidden="true" width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="{{ c.i }}"></path></svg>{{ c.t }}</button></sc-for></div>`)}
${card(`${h2('뭐가 도움이 됐어요?')}<div style="height: 12px"></div>${pills('helps')}`)}
</main><div style="position: absolute; left: 18px; right: 18px; bottom: 28px">${cta('저장하기','save')}</div>`)}

${sc('isSaved',`<main style="position: absolute; inset: 0; padding: 20px 20px 30px; box-sizing: border-box; display: flex; flex-direction: column; align-items: center">
<div style="margin-top: 104px; position: relative; width: 210px; height: 210px; display: flex; align-items: center; justify-content: center">${drop('calm',210,'position: absolute; inset: 0')}<span style="position: relative">${ic('check',84,2)}</span></div>
<div style="margin-top: 34px; text-align: center">${h1('잘 적어뒀어요.<br>이제 잊고 지내세요.',29)}<p style="margin: 12px 0 0; font-size: 16px; color: ${sub}">오늘 밤 10시 30분에 다시 여쭤볼게요.</p></div>
<div style="margin-top: auto; width: 100%; display: flex; flex-direction: column; gap: 6px">${cta('홈으로','goHome')}<button type="button" onClick="{{ undo }}" style="${b} height: 48px; background: transparent; text-align: center; font-size: 16px; font-weight: 500; color: ${sub}">방금 기록 취소</button></div></main>`)}

${sc('isExp',scroll(`${head(h1('베개를 높이면<br>속이 편할까?'))}
${card(`<div style="display: flex; justify-content: space-between; align-items: baseline">${h2('높인 다음 날')}<span style="font-size: 14px; color: ${sub}">5번 중 3번</span></div><div style="display: flex; justify-content: space-between; margin-top: 14px"><sc-for list="{{ laneA }}" as="d" hint-placeholder-count="5"><div style="position: relative; width: 58px; height: 58px; display: flex; align-items: center; justify-content: center"><sc-if value="{{ d.has }}" hint-placeholder-val="{{ true }}">${drop('d',58,'position: absolute; inset: 0')}</sc-if><sc-if value="{{ d.none }}" hint-placeholder-val="{{ false }}"><span style="position: absolute; inset: 7px; border-radius: 50%; border: 2px dashed rgba(16,35,31,0.28)"></span></sc-if><span style="position: relative; font-size: 19px; font-weight: 700">{{ d.n }}</span></div></sc-for></div>`)}
${card(`<div style="display: flex; justify-content: space-between; align-items: baseline">${h2('평소대로 잔 다음 날')}<span style="font-size: 14px; color: ${sub}">5번 중 3번</span></div><div style="display: flex; justify-content: space-between; margin-top: 14px"><sc-for list="{{ laneB }}" as="d" hint-placeholder-count="5"><div style="position: relative; width: 58px; height: 58px; display: flex; align-items: center; justify-content: center"><sc-if value="{{ d.has }}" hint-placeholder-val="{{ true }}">${drop('d',58,'position: absolute; inset: 0')}</sc-if><sc-if value="{{ d.none }}" hint-placeholder-val="{{ false }}"><span style="position: absolute; inset: 7px; border-radius: 50%; border: 2px dashed rgba(16,35,31,0.28)"></span></sc-if><span style="position: relative; font-size: 19px; font-weight: 700">{{ d.n }}</span></div></sc-for></div>`)}
${card(`${h2('아직은 우연일 수 있어요')}<p style="margin: 6px 0 0; font-size: 15px; line-height: 1.55; color: ${sub}">양쪽 모두 5번씩 모이면 알려드릴게요.<br>1월 1일쯤 볼 수 있어요.</p>`)}
${card(`<p style="margin: 0; font-size: 14px; color: ${sub}">오늘 밤 할 일</p><p style="margin: 2px 0 0; font-size: 21px; font-weight: 700; letter-spacing: -0.03em">평소 베개로 주무세요</p>`)}`))}

${sc('isVisit',scroll(`${head(h1('선생님께<br>이렇게 말하세요'))}
<div class="s" style="margin: 0 -18px; padding: 4px 18px; display: flex; gap: 8px; overflow-x: auto; flex: none"><sc-for list="{{ depts }}" as="c" hint-placeholder-count="4"><button type="button" class="{{ c.cls }}" onClick="{{ c.pick }}" aria-pressed="{{ c.on }}" style="${b} height: 44px; flex: none; padding: 0 17px; border-radius: 22px; font-size: 15px; font-weight: 500; color: {{ c.fg }}">{{ c.t }}</button></sc-for></div>
${card(`<div style="display: flex; flex-direction: column; gap: 12px; font-size: 21px; line-height: 1.42; font-weight: 700; letter-spacing: -0.035em"><sc-for list="{{ lines }}" as="l" hint-placeholder-count="3"><p style="margin: 0">{{ l }}</p></sc-for></div>`,'padding: 24px 22px')}
${card(`<div style="display: flex; justify-content: space-between; align-items: baseline">${h2('지난 30일')}<span style="font-size: 14px; color: ${sub}">17일 불편했어요</span></div><div role="img" aria-label="지난 30일 하루 최고 불편 정도" style="height: 92px; margin-top: 14px; display: flex; align-items: flex-end; gap: 3px"><sc-for list="{{ month }}" as="d" hint-placeholder-count="30"><span style="flex: 1; height: {{ d.h }}; border-radius: 5px; background: {{ d.bg }}"></span></sc-for></div><div style="display: flex; justify-content: space-between; margin-top: 8px; font-size: 14px; color: ${sub}"><span>11월 25일</span><span>어제</span></div>`)}
${cta('{{ copyText }}','copy')}<a href="Sheet.dc.html" class="g" style="height: 50px; flex: none; border-radius: 25px; display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 700; color: ${ink}; text-decoration: none">종이 한 장으로 뽑기</a>`))}

${sc('isRec',scroll(`${head(h1('검사 기록'))}
${card(`<p style="margin: 0; font-size: 14px; color: ${sub}">4월 콜레스테롤이 서로 달라요</p><div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-top: 12px"><button type="button" class="{{ fixA }}" onClick="{{ pickA }}" style="${b} border-radius: 22px; padding: 14px 16px; color: {{ fgA }}"><span style="display: block; font-size: 14px">병원 검사지</span><span style="display: block; font-size: 36px; line-height: 1.25; font-weight: 700; letter-spacing: -0.04em">188</span></button><button type="button" class="{{ fixB }}" onClick="{{ pickB }}" style="${b} border-radius: 22px; padding: 14px 16px; color: {{ fgB }}"><span style="display: block; font-size: 14px">내 메모</span><span style="display: block; font-size: 36px; line-height: 1.25; font-weight: 700; letter-spacing: -0.04em">198</span></button></div><p style="margin: 12px 0 0; font-size: 15px">{{ fixNote }}</p>`)}
${card(`<div style="margin-bottom: 10px">${h2('다시 받을 검사')}</div>${li('1월','간 수치 혈액검사','10월 검진에서 3개월 뒤 권고')}${li('3월','위내시경','올해 3월에서 1년 뒤')}`,'padding-bottom: 6px')}
${card(`<div style="margin-bottom: 10px">${h2('이미 확인한 검사')}</div>${li('5월','폐기능','당시 정상 범위')}${li('5월','흉부 X선','당시 특이 소견 없음')}`,'padding-bottom: 6px')}<button type="button" class="g" onClick="{{ goRules }}" style="${b} height: 48px; flex: none; border-radius: 24px; text-align: center; font-size: 16px; font-weight: 700">매일 묻는 질문 바꾸기</button>`))}

${sc('isAlert',`<main style="position: absolute; inset: 0; background: #FFFFFF; padding: 20px 20px 30px; box-sizing: border-box; display: flex; flex-direction: column">
<button type="button" onClick="{{ goHome }}" aria-label="닫기" style="${b} width: 46px; height: 46px; border-radius: 23px; background: #F0F2F1; display: flex; align-items: center; justify-content: center">${ic('x',22,2)}</button>
<h1 style="margin: 18px 0 14px; font-size: 29px; line-height: 1.3; font-weight: 700; letter-spacing: -0.035em; color: #A31F16">하나라도 해당하면<br>바로 전화하세요</h1>
<ul style="margin: 0; padding: 0; list-style: none; font-size: 17px; font-weight: 500">${['쥐어짜거나 찢는 듯한 가슴 통증','팔, 턱, 등으로 퍼지는 통증과 식은땀','쉬어도 말하기 힘들 만큼 숨이 참','실신했거나 입술이 파래짐','피를 토하거나 기침에 피, 검은 변'].map(t=>`<li style="padding: 13px 0; border-bottom: 1px solid #E3E7E5">${t}</li>`).join('')}</ul>
<a href="tel:119" style="margin-top: 20px; height: 76px; flex: none; border-radius: 38px; background: #C2261B; color: #FFFFFF; display: flex; align-items: center; justify-content: center; gap: 12px; font-size: 24px; font-weight: 700; text-decoration: none">${ic('phone',28,2)}119 전화하기</a>
<section style="margin-top: auto"><h2 style="margin: 0 0 6px; font-size: 16px; font-weight: 700">이럴 땐 며칠 안에 병원으로</h2><p style="margin: 0; font-size: 15px; line-height: 1.6; color: ${sub}">갑자기 삼키기 어려움, 이유 없는 체중 감소, 고열과 누런 가래, 몸 한쪽 띠 모양 물집</p></section></main>`)}

${sc('isStart',`<main class="s" style="position: absolute; inset: 0; overflow-y: auto; padding: 44px 18px 28px; box-sizing: border-box; display: flex; flex-direction: column">
<div style="padding: 0 4px">${h1('무엇이 불편하세요?',30)}<p style="margin: 6px 0 22px; color: ${sub}">고른 것만 물어볼게요. 언제든 바꿀 수 있어요.</p></div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px"><sc-for list="{{ packs }}" as="c" hint-placeholder-count="6"><button type="button" class="{{ c.cls }}" onClick="{{ c.pick }}" aria-pressed="{{ c.on }}" style="${b} height: 148px; border-radius: 28px; padding: 18px; color: {{ c.fg }}; display: flex; flex-direction: column"><svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="{{ c.i }}"></path></svg><span style="margin-top: auto; font-size: 18px; font-weight: 700; letter-spacing: -0.02em">{{ c.t }}</span><span style="font-size: 14px">{{ c.d }}</span></button></sc-for></div>
<p style="margin: auto 0 14px; text-align: center; font-size: 15px; color: ${sub}">{{ packNote }}</p>${cta('시작하기','goHome')}</main>`)}

${sc('isRules',`<main class="s" style="position: absolute; inset: 0; overflow-y: auto; padding: 20px 18px 28px; box-sizing: border-box; display: flex; flex-direction: column; gap: 14px">
${round('back','goRec','뒤로')}<div style="padding: 0 4px">${h1('언제 무엇을<br>물어볼까요?')}</div>
${rule(`<span>불편함이</span>${pick('기준 점수',['2점','3점','4점'])}<span>이상이면</span>${pick('물어볼 것',['위치와 상황','위치만','상황만'])}<span>묻기</span>`)}
${rule(`${pick('시간대',['아침','밤'])}<span>에는</span>${pick('추가 질문',['자는 자세','코막힘','입마름'])}<span>도 묻기</span>`)}
${rule(`<span>실험 중엔 매번</span>${pick('실험 질문',['어젯밤 베개'])}<span>묻기</span>`)}
<section style="border-radius: 28px; padding: 18px 20px; background: #FFFFFF; display: flex; gap: 14px; color: #A31F16">${ic('alert',26,2)}<div><h2 style="margin: 0; font-size: 17px; font-weight: 700">급할 때 안내는 항상 켜져 있어요</h2><p style="margin: 3px 0 0; font-size: 15px; color: ${sub}">설정으로 끌 수 없어요.</p></div></section>
<div style="margin-top: auto">${cta('저장하기','goRec')}</div></main>`)}

${sc('hasTabs',`<nav aria-label="주 메뉴" class="g t" style="position: absolute; left: 16px; right: 16px; bottom: 24px; height: 70px; border-radius: 35px; display: flex; align-items: center; padding: 0 5px"><sc-for list="{{ tabs }}" as="t" hint-placeholder-count="5"><button type="button" onClick="{{ t.go }}" aria-label="{{ t.t }}" class="{{ t.cls }}" style="${b} flex: 1; height: 60px; border-radius: 30px; background-color: transparent; color: {{ t.fg }}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; font-size: 12px; font-weight: {{ t.fw }}"><svg aria-hidden="true" width="{{ t.s }}" height="{{ t.s }}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="{{ t.i }}"></path></svg><span>{{ t.l }}</span></button></sc-for></nav>`)}`;

const D=[3,0,5,4,null,1,2,6,3,0,1,4,5,null,2,0,3,1,null,6,4,1,null,0,2,4,1,3,3,4];
const script=`state = { view: null, level: null, saved: null, arm: null, sel: null, dept: 0, copied: false, fix: null, packs: ['gi', 'sleep'] };
renderVals() {
  const s = this.state, start = this.props.start ?? 'home', view = s.view ?? start;
  const level = s.level ?? (start === 'detail' ? 7 : 4), num = Math.round(level);
  const stops = [[0, 74, 198, 192], [2, 122, 214, 172], [4, 250, 214, 104], [6.5, 255, 160, 92], [10, 236, 82, 88]];
  const rgb = (n) => { let i = 0; while (i < 3 && n > stops[i + 1][0]) i++; const a = stops[i], z = stops[i + 1], t = (n - a[0]) / (z[0] - a[0]); return [1, 2, 3].map((k) => Math.round(a[k] + (z[k] - a[k]) * t)); };
  const css = (n) => 'rgb(' + rgb(n).join(',') + ')', mix = (n, a) => 'rgba(' + rgb(n).join(',') + ',' + a + ')';
  const shape = (n) => {
    const t = n / 10, K = 9, amp = 0.02 + t * 0.2; let d = '';
    for (let i = 0; i < 216; i++) {
      const a = (i / 216) * Math.PI * 2, w = (1 - t) * Math.cos(K * a) + t * (1 - 2 * Math.abs(Math.sin((K * a) / 2)));
      const r = 116 * (1 + (n < 0.3 ? 0 : amp * w) + (1 - t) * 0.025 * Math.sin(2 * a + 1)), q = a + n * 0.09;
      d += (i ? 'L' : 'M') + (r * Math.cos(q)).toFixed(1) + ' ' + (r * Math.sin(q)).toFixed(1) + ' ';
    }
    return { d: d + 'Z', c: css(n), dark: css(Math.min(10, n + 1)) };
  };
  const words = ['아주 편안해요', '거의 모르겠어요', '살짝 느껴져요', '조금 신경 쓰여요', '자꾸 신경 쓰여요', '일에 방해돼요', '꽤 방해돼요', '집중하기 어려워요', '하던 일을 멈췄어요', '아무것도 못 하겠어요', '견딜 수 없어요'];
  const go = (v) => () => this.setState({ view: v });
  const sel = s.sel ?? (start === 'detail' ? ['가슴 가운데', '식사', '눕기', '앉기'] : []);
  const look = (on) => ({ on, cls: on ? 'd' : 'c', fg: on ? '#FFFFFF' : '${ink}' });
  const chip = (t) => ({ t, ...look(sel.includes(t)), pick: () => this.setState({ sel: sel.includes(t) ? sel.filter((x) => x !== t) : [...sel, t] }) });
  const save = () => this.setState({ view: 'saved', saved: num });
  const has = s.saved !== null, tone = view === 'check' || view === 'detail' ? level : view === 'saved' ? 0 : 2;
  const days = [['월', 1], ['화', 3], ['수', 3], ['목', 4], ['금', s.saved], ['토', null], ['일', null]];
  const L = [['소화기', ['“한 달 중 17일, 속이 쓰렸어요.”', '“밥 먹고 누우면 제일 심해요.”', '“일어나 앉으면 좀 나아요.”']], ['호흡기', ['“가슴이 답답한 날이 있었어요.”', '“숨이 차거나 쌕쌕거리진 않아요.”', '“폐기능 검사는 5월에 했어요.”']], ['이비인후', ['“아침에 입이 자주 말라요.”', '“코는 왼쪽이 더 막혀요.”', '“베개를 높여보는 중이에요.”']], ['재활', ['“오래 앉으면 목이 뻐근해요.”', '“팔이 저리진 않아요.”', '“걸으면 조금 풀려요.”']], ['검진', ['“간 수치를 다시 재러 왔어요.”', '“술은 한 달에 네 번 적었어요.”', '“지난 결과지를 가져왔어요.”']]];
  const lane = (xs) => [...xs, null, null].map((n) => (n === null ? { has: false, none: true, n: '' } : { ...shape(n), has: true, none: false, n }));
  const PK = [['gi', '속쓰림, 소화', '신물, 목 이물감', '${I.flame}'], ['resp', '숨, 기침', '답답함, 가래', '${I.wind}'], ['sleep', '코막힘, 잠', '코골이, 입마름', '${I.moon}'], ['pain', '두통, 허리', '목, 어깨까지', '${I.bolt}'], ['check', '검진 관리', '약, 술, 재검', '${I.doc}'], ['own', '직접 만들기', '내 질문 적기', '${I.plus}']];
  const month = ${JSON.stringify(D)};
  const tab = (l, v, i) => ({ l, t: l, i, s: 24, go: go(v), cls: view === v ? 'on' : '', fg: view === v ? '${ink}' : '${sub}', fw: view === v ? 700 : 500 });
  return {
    isHome: view === 'home', isCheck: view === 'check', isDetail: view === 'detail', isSaved: view === 'saved', isExp: view === 'exp', isVisit: view === 'visit', isRec: view === 'rec', isAlert: view === 'alert', isStart: view === 'start', isRules: view === 'rules', goRules: go('rules'),
    packs: PK.map(([id, t, d, i]) => ({ t, d, i, ...look(s.packs.includes(id)), pick: () => this.setState({ packs: s.packs.includes(id) ? s.packs.filter((x) => x !== id) : [...s.packs, id] }) })),
    packNote: s.packs.length ? s.packs.length + '개 골랐어요. 하루 두 번만 여쭤볼게요.' : '안 골라도 괜찮아요. 기본 질문만 드릴게요.',
    hasTabs: ['home', 'exp', 'visit', 'rec'].includes(view),
    goHome: go('home'), goCheck: go('check'), goExp: go('exp'), goRec: go('rec'), goAlert: go('alert'), save,
    undo: () => this.setState({ view: 'check', saved: null }),
    next: () => (num < 2 ? save() : this.setState({ view: 'detail' })), checkBtn: num < 2 ? '이대로 저장' : '다음',
    wall: ((p) => 'radial-gradient(100% 50% at 100% 0%, ' + p[0] + ', transparent 75%), radial-gradient(95% 48% at 0% 38%, ' + p[1] + ', transparent 75%), radial-gradient(100% 46% at 100% 80%, ' + p[2] + ', transparent 75%), ' + p[3])(tone < 3 || !['check', 'detail'].includes(view) ? ['rgba(255,214,186,0.85)', 'rgba(112,214,208,0.7)', 'rgba(132,200,240,0.7)', '#EDF7F8'] : [mix(Math.min(10, tone + 1.5), 0.6), mix(tone, 0.55), mix(Math.max(3.6, tone - 2), 0.55), '#FFF8F1']),
    hello: has ? '오늘 아침은 끝났어요' : '좋은 아침이에요', cardTitle: has ? '오늘 아침 ' + s.saved + '\\n' + words[s.saved] : '지금 속은\\n어떠세요?', cardSub: has ? '밤 10시 30분에 다시 만나요' : '밀어서 고르면 끝', cardBtn: has ? '다시 기록' : '기록하기',
    miniR: has ? '-74px' : '-34px', mini: shape(has ? s.saved : 1.4), big: shape(level), calm: shape(0),
    week: days.map(([t, n], i) => ({ t, n: n === null ? '' : n, h: n === null ? '26px' : 26 + n * 7 + 'px', bg: n === null ? 'transparent' : 'linear-gradient(120deg, rgba(255,255,255,0.75), rgba(255,255,255,0) 55%), ' + css(n), bd: n === null ? '2px dashed rgba(16,35,31,0.25)' : '0', sh: n === null ? 'none' : 'inset 0 0 0 1.5px rgba(255,255,255,0.6), 0 5px 12px ' + mix(n, 0.4), fg: i === 4 ? '${ink}' : '${sub}', fw: i === 4 ? 700 : 400 })),
    weekNote: has ? '5일 기록' : '4일 기록',
    days: Array.from({ length: 14 }, (_, i) => ({ bg: i < 6 ? '${ink}' : 'rgba(16,35,31,0.16)' })),
    level, num, word: words[num], say: num + '점, ' + words[num],
    slide: (e) => this.setState({ level: Number(e.target.value) }),
    ticks: Array.from({ length: 11 }, () => ({ bg: 'rgba(16,35,31,0.28)' })),
    arms: ['높임', '평소대로'].map((t) => ({ t, ...look(s.arm === t), pick: () => this.setState({ arm: t }) })),
    spots: ['목', '가슴 가운데', '명치', '배', '등'].map(chip), helps: ['물', '앉기', '산책', '약', '없음'].map(chip),
    acts: [['식사', '${I.meal}'], ['눕기', '${I.lie}'], ['커피', '${I.cup}'], ['술', '${I.wine}'], ['몸 숙이기', '${I.bend}'], ['긴장', '${I.bolt}']].map(([t, i]) => ({ ...chip(t), i })),
    laneA: lane([2, 1, 3]), laneB: lane([4, 3, 4]),
    depts: L.map(([t], i) => ({ t, ...look(i === s.dept), pick: () => this.setState({ dept: i, copied: false }) })), lines: L[s.dept][1],
    month: month.map((n) => ({ h: n === null ? '3px' : 8 + n * 14 + 'px', bg: n === null ? 'rgba(16,35,31,0.25)' : css(n) })),
    copyText: s.copied ? '복사했어요' : '세 문장 복사하기',
    copy: () => { try { navigator.clipboard?.writeText(L[s.dept][1].join('\\n'))?.catch?.(() => {}); } catch (e) {} this.setState({ copied: true }); },
    fixA: s.fix === 'a' ? 'd' : 'c', fgA: s.fix === 'a' ? '#FFFFFF' : '${ink}', fixB: s.fix === 'b' ? 'd' : 'c', fgB: s.fix === 'b' ? '#FFFFFF' : '${ink}', pickA: () => this.setState({ fix: 'a' }), pickB: () => this.setState({ fix: 'b' }),
    fixNote: s.fix === 'a' ? '검사지 값 188로 맞췄어요.' : s.fix === 'b' ? '메모 값 198을 그대로 뒀어요.' : '맞는 쪽을 눌러주세요.',
    tabs: [tab('홈', 'home', '${I.home}'), tab('실험', 'exp', '${I.flask}'), { l: '기록', t: '기록하기', i: '${I.plus}', s: 26, go: go('check'), cls: 'd', fg: '#FFFFFF', fw: 700 }, tab('진료', 'visit', '${I.doc}'), tab('검사', 'rec', '${I.box}')],
  };
}`;
const css=`body{margin:0}
.g{background:linear-gradient(140deg,rgba(255,255,255,.66),rgba(255,255,255,.36) 55%,rgba(255,255,255,.52));-webkit-backdrop-filter:blur(20px) saturate(180%);backdrop-filter:blur(20px) saturate(180%);box-shadow:inset 1.5px 1.5px 1px -.5px #fff,inset -1.5px -1.5px 1px -.5px rgba(255,255,255,.85),inset 0 0 14px rgba(255,255,255,.45),0 0 0 .5px rgba(16,60,52,.10),0 14px 34px rgba(16,60,52,.13)}
.s{scrollbar-width:none}.s::-webkit-scrollbar{display:none}
.t{background:linear-gradient(140deg,rgba(255,255,255,.62),rgba(255,255,255,.42))}
.c{background:rgba(255,255,255,.55);box-shadow:inset 1px 1px 1px #fff,0 0 0 .5px rgba(16,60,52,.12),0 3px 8px rgba(16,60,52,.06)}
.d{background:linear-gradient(160deg,rgba(38,72,65,.94),rgba(14,34,30,.96));box-shadow:inset 1px 1.5px 1px rgba(255,255,255,.42),inset -1px -1px 1px rgba(255,255,255,.16),0 8px 20px rgba(14,34,30,.24)}
.on{background:rgba(255,255,255,.72);box-shadow:inset 1px 1px 1px #fff,0 2px 8px rgba(16,60,52,.12)}
.r{-webkit-appearance:none;appearance:none;background:transparent;cursor:grab;border-radius:29px}
.r::-webkit-slider-thumb{-webkit-appearance:none;width:58px;height:58px;border-radius:29px;background:radial-gradient(circle at 32% 22%,#fff,rgba(255,255,255,.7) 60%,rgba(255,255,255,.95));box-shadow:inset 0 0 0 1px #fff,0 6px 16px rgba(16,60,52,.28)}
.r::-moz-range-thumb{width:58px;height:58px;border:0;border-radius:29px;background:#fff;box-shadow:0 6px 16px rgba(16,60,52,.28)}
button:focus-visible,a:focus-visible,.r:focus-visible{outline:3px solid ${ink};outline-offset:2px}
@media (prefers-reduced-transparency:reduce){.g,.t,.c{background:#fff;-webkit-backdrop-filter:none;backdrop-filter:none}}`;
const wrap=(title,root,scr,props,helmet)=>`<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
${helmet}
</helmet>
${root}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='${JSON.stringify({...props,$preview:{width:390,height:844}})}'>
class Component extends DCLogic {
${scr}
}
</script>
</body>
</html>
`;
const opts=['home','check','detail','saved','exp','visit','rec','alert','start','rules'];
fs.writeFileSync('v2/project/App.dc.html',wrap('케어로그 앱',`<div style="width: 390px; height: 844px; overflow: hidden; position: relative; color: ${ink}; font-family: ${F}; font-size: 16px; line-height: 1.5; word-break: keep-all">
${body}
</div>`,script,{start:{editor:'enum',options:opts,default:'home',section:'처음 보이는 화면'}},`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap">
<style>
${css}
</style>`));
const B=[['Check','check','기록하기'],['More','detail','불편할 때 더 묻기'],['Kept','saved','저장 완료'],['Try','exp','실험'],['Talk','visit','진료 준비'],['Tests','rec','검사 기록'],['Urgent','alert','급할 때'],['Begin','start','처음 시작'],['Ask','rules','질문 바꾸기']];
for(const [n,s,t] of B)fs.writeFileSync(`v2/project/${n}.dc.html`,wrap(t,`<div style="width: 390px; height: 844px; overflow: hidden"><dc-import name="App" start="${s}" hint-size="390px,844px"></dc-import></div>`,'renderVals() { return {}; }',{},'<style>\nbody{margin:0}\n</style>'));
// 미리보기
const P=process.argv[2];fs.mkdirSync(P,{recursive:true});
let rt=fs.readFileSync('prev.mjs','utf8').match(/const rt=`([\s\S]*?)`;/)[1].replace("if(a.name==='onclick')e.onclick=v;","if(a.name==='onclick')e.onclick=v;if(a.name==='onchange')e.oninput=v;");
const h=fs.readFileSync('v2/project/App.dc.html','utf8');
for(const s of opts)fs.writeFileSync(`${P}/${s}.html`,`<!doctype html><html lang="ko"><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap"><style>${css}</style><body><template id="t">${h.match(/<\/helmet>([\s\S]*)<\/x-dc>/)[1]}</template><div id="r"></div><script>${rt}
${h.match(/data-dc-script[^>]*>([\s\S]*?)<\/script>/)[1]}
const c=new Component({start:'${s}'});function draw(){r.replaceChildren();R(t.content,c.renderVals(),r)}draw()</script></body></html>`);
const sheet=(f,a)=>fs.writeFileSync(`${P}/${f}.html`,'<!doctype html><meta charset=utf-8><body style="margin:0;background:#999;display:flex;gap:16px">'+a.map(n=>`<iframe src="${n}.html" style="border:0;flex:none;width:390px;height:844px"></iframe>`).join(''));
sheet('s1',opts.slice(0,4));sheet('s2',opts.slice(4));sheet('s3',['start','rules','visit','rec']);
await import('./wide.mjs').then(m=>m.default({ink,sub,F,b,ic,css,wrap,D,P,rt,h1,h2}));
