// 가짜 구글 서버 위에서 sync.js 를 시험합니다. 실행: node build/test-sync.js
const fs=require('fs'),vm=require('vm'),assert=require('assert');
let S={},made=0,failNext=null,trashed=false;
const col=s=>[...s].reduce((n,c)=>n*26+c.charCodeAt(0)-64,0)-1;
const J=(o,s=200)=>({ok:s<400,status:s,json:async()=>o});
async function fetch(u,o={}){const m=o.method||'GET',b=o.body&&JSON.parse(o.body);u=decodeURIComponent(u);
 if(failNext!=null){const s=failNext;failNext=null;if(s==='net')throw Error('net');return J({error:{message:'x'}},s)}
 if(u.includes('/drive/v3/files?'))return J({files:made&&!trashed?[{id:'SID'}]:[]});
 if(u.includes('/drive/v3/files/'))return J({id:'SID',trashed});
 if(m==='POST'&&u.endsWith('/spreadsheets')){made++;b.sheets.forEach((s,i)=>S[s.properties.title]={gid:i,v:s.data?[s.data[0].rowData[0].values.map(c=>c.userEnteredValue.stringValue)]:[]});return J({spreadsheetId:'SID'})}
 if(u.includes('?fields=sheets.properties'))return J({sheets:Object.keys(S).map(t=>({properties:{title:t,sheetId:S[t].gid}}))});
 if(u.includes('values:batchGet'))return J({valueRanges:[...u.matchAll(/ranges='([^']+)'/g)].map(x=>({values:S[x[1]].v.length?S[x[1]].v.map(r=>[...r]):undefined}))});
 if(u.includes('values:batchUpdate')){b.data.forEach(d=>{const x=d.range.match(/'(.+)'!([A-Z]+)(\d+)/);S[x[1]].v[x[3]-1][col(x[2])]=d.values[0][0]});return J({})}
 if(u.includes(':append')){const t=u.match(/'(.+)'!/)[1];b.values.forEach(r=>S[t].v.push(r));return J({})}
 if(u.includes(':batchUpdate')){return J({replies:b.requests.map(r=>{if(r.addSheet){const t=r.addSheet.properties.title;S[t]={gid:90+Object.keys(S).length,v:[]};return{addSheet:{properties:{title:t,sheetId:S[t].gid}}}}
  const g=r.deleteDimension.range,s=Object.values(S).find(x=>x.gid===g.sheetId);s.v.splice(g.startIndex,g.endIndex-g.startIndex);return{}})})}
 if(m==='PUT'){const x=u.match(/'(.+)'!([A-Z]+)(\d+)/);b.values.forEach((r,i)=>{const row=S[x[1]].v[x[3]-1+i]=S[x[1]].v[x[3]-1+i]||[];r.forEach((c,j)=>row[col(x[2])+j]=c)});return J({})}
 throw Error('모르는 요청 '+m+' '+u)}
const src=fs.readFileSync('android/app/src/main/assets/app.js','utf8');
const part=src.slice(src.indexOf('// ---------- 날짜'),src.indexOf('// ---------- 화면에 넣을 값'));
function phone(){const disk={},c={fetch,console,setTimeout:(f,ms)=>ms<1000?setTimeout(f,ms):0,clearTimeout,encodeURIComponent,Date,window:{addEventListener(){}},draw(){},confirm:()=>true,values:()=>({}),
 Native:{get:k=>disk[k]||'',put:(k,v)=>{disk[k]=v;return true},token:(id)=>setImmediate(()=>c.onToken(id,'T','')),forget(){c.forgot=(c.forgot||0)+1},remind(){}}};
 c.set=o=>Object.assign(vm.runInContext('S',c),o);vm.createContext(c);vm.runInContext(fs.readFileSync('build/sync.js','utf8')+'\n'+part,c);c.disk=disk;c.go=x=>vm.runInContext(x,c);return c}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const log=(id,score,memo='')=>`send('log',{id:'${id}',at:'2026-12-25T08:00:00',date:now().date,slot:'아침',score:${score},spots:'명치',acts:'',helps:'',exp:'',arm:'',extra:'',memo:${JSON.stringify(memo)}})`;
 const a=phone();a.go("send('conf',{packs:['gi'],min:2})");a.go(log('r1',3,'=1+1'));assert(!made);assert.equal(JSON.parse(a.disk.db).logs.length,1);
 await a.go('connect()');await wait(50);assert.equal(made,1);assert.equal(S['기록'].v.length,2);assert.equal(S['기록'].v[1][11],'=1+1');assert.equal(S['기록'].v[1][4],3);assert.equal(S['요약'].v[1][1],1);assert.equal(a.go('queue.length'),0);
 // 재전송해도 한 줄
 await a.go("pushOps('SID',[{op:'log',data:DB.logs[0]},{op:'log',data:DB.logs[0]}],DB.logs)");assert.equal(S['기록'].v.length,2);
 // 끊김 뒤 전송
 failNext='net';a.go(log('r2',0));await wait(50);assert.equal(a.go('queue.length'),1);a.go('flush()');await wait(50);assert.equal(S['기록'].v.length,3);assert.equal(a.go('queue.length'),0);
 // 토큰 만료
 failNext=401;a.go(log('r3',5));await wait(50);assert.equal(a.forgot,1);assert.equal(S['기록'].v.length,4);
 // 열 추가·순서 변경
 S['기록'].v=S['기록'].v.map((r,i)=>[i?'':'내 열',...r]);a.go(log('r4',7));await wait(50);assert.equal(S['기록'].v[4][5],7);assert.equal(S['기록'].v[4][0],'');
 // 취소, 상태
 a.go("send('unlog',{id:'r2'})");await wait(50);assert(!S['기록'].v.some(r=>r.includes('r2')));assert.equal(S['기록'].v.length,4);
 a.go("send('lab',{id:'l1',date:'2026-04-11',item:'x',value:'1',unit:'',source:'내 메모',status:''});send('status',{tab:'lab',ids:['l1'],status:'제외'})");await wait(80);assert.equal(S['검사값'].v[1][6],'제외');
 a.go("send('conf',{packs:['gi'],min:4})");await wait(50);assert.equal(S['설정'].v.length,2);
 // 시트에서 고친 점수 가져오기
 S['기록'].v[1][5]=6;a.go('pulled=0');await a.go('pull()');assert.equal(a.go("DB.logs.find(r=>r.id==='r1').score"),6);
 // 시트를 비워도 휴대폰 기록은 유지
 const back=S['기록'].v;S['기록'].v=[back[0]];a.go('pulled=0');await a.go('pull()');assert.equal(a.go('DB.logs.length'),3);S['기록'].v=back;
 // 새 휴대폰: 같은 시트를 찾아 복원하고 합치기
 const b=phone();b.go(log('n1',1));await b.go('connect()');await wait(50);assert.equal(made,1);assert.equal(b.go('DB.logs.length'),4);assert.equal(b.go('DB.config.min'),4);assert.equal(S['기록'].v.length,5);
 // 탭 삭제
 delete S['검사값'];a.go("send('lab',{id:'l2',date:'2026-04-11',item:'x',value:'1',unit:'',source:'내 메모',status:''})");await wait(80);assert.equal(S['검사값'].v.length,2);
 // 시트 삭제 뒤 다시 연결
 trashed=true;a.go('pulled=0');await a.go('pull()');await wait(20);assert.equal(a.go('LINK.on'),false);assert(a.go('DB.logs.length')>=3);
 console.log('동기화 테스트 통과');
})().catch(e=>{console.error(e);process.exit(1)});
