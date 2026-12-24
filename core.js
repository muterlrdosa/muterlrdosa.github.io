// 도깨비 굴 방치형 규칙. 화면과 분리해 자동 시험이 된다. 길이는 도트, 시간은 초
(function(root){
// 개발 기간 배율: 경험치, 엽전, 모든 재화, 알 부화, 보물 이상 확률. 출시할 때 이 숫자만 1로 바꾼다
const RATE=root.RATE_||100;
const rx=w=>{const o={};for(const k in w)o[k]=k==='coin'?w[k]:w[k]*RATE;return o};
// 보물 이상만 배율을 곱해 다시 100%로 맞춘다
const bst=(o,n)=>{if(RATE===1)return o;const w=o.map((v,i)=>i>2?v*RATE:v),s=w.reduce((a,b)=>a+b,0),r=w.map(v=>Math.round(v/s*(n||10)*100)/(n||10));r[0]=Math.max(0,Math.round((100-r.slice(1).reduce((a,b)=>a+b,0))*(n||10))/(n||10));return r};
const R=(a,b)=>a+Math.random()*(b-a),cl=(x,a,b)=>x<a?a:x>b?b:x,pick=a=>a[Math.random()*a.length|0];
// 처음 몇 층은 약하게: 적의 공격력과 체력
const EZ=[1,.3,.4,.5,.6,.7,.8,.87,.94],EH=[1,.6,.7,.8,.88,.95];for(let f=54;f<96;f++)EH[f]=1-.6*Math.sin(Math.PI*(f-54)/42);EH[70]*=.75; // 60층대 벽 낮추기
const GN=['범품','양품','명품','보물','신물','귀물','천물'],SLOT={sword:'칼',armor:'갑옷',charm:'노리개'},SK_=Object.keys(SLOT);
const NAME={sword:['녹슨 환도','이 빠진 환도','나무 목검','부엌칼','낫칼','무딘 직도','짧은 단도','새끼줄 감은 칼','투박한 쇠칼','병졸의 환도','날 선 환도','대나무 칼집 칼','옥 고리 칼','버들잎 칼','사냥꾼의 칼','솔잎 직도','이끼 낀 청동검','포졸의 칼','약초꾼의 칼','비취 환도','푸른 서슬','물결 칼','서리 직도','달빛 환도','학 무늬 칼','청룡 비늘 칼','파도 협도','얼음 단검','별무늬 운검','쪽빛 쌍날검','자줏빛 북두검','무당의 방울칼','원귀의 칼','자수정 환도','거미 칼','안개 직도','박쥐 날개 칼','붓글씨 부적 칼','먹구름 협도','뱀 허리 칼','도깨비왕의 칼','금룡검','해돋이 환도','범 이빨 칼','봉황 깃 칼','금관 환두대도','벼락 직도','연꽃 보검','왕의 운검','호랑이 사인검','핏빛 도깨비 칼','불타는 환두대도','심장이 박힌 칼','붉은 용의 송곳니','지옥문 대도','은하수 검','청룡의 숨결','하늘못 보검','비천의 날개검','천지를 가르는 검'],armor:['누더기 도포','무명 무복','청린 갑주','자린 갑주','도깨비왕의 갑주'],charm:['짚 노리개','백옥 노리개','청옥 노리개','자수정 노리개','금룡 노리개']};
const TR={atk:{n:'공격력',c:8,g:1},hp:{n:'체력',c:8,g:1},as:{n:'공격 속도',c:60,mx:100,g:1.5},cc:{n:'치명타 확률',c:50,mx:110,g:1.45},cd:{n:'치명타 피해',c:40,g:1.15},gold:{n:'엽전 획득',c:45,g:1.2}};
const SK={draw:{n:'발도',u:1,c:1.3,m:3.4,i:8,d:'가까운 적을 한 칼에 벤다'},spin:{n:'회전베기',u:1,c:1.7,m:.55,i:0,d:'주위를 돌며 연달아 벤다'},rush:{n:'돌진참',u:1,c:1.5,m:2.8,i:1,d:'앞의 떼를 한데 밀어붙이며 벤다'},fan:{n:'검기난무',u:5,c:1.9,m:1.05,i:2,d:'먹 검기 다섯 줄기를 날린다'},flurry:{n:'연환격',u:8,c:1.8,m:.95,i:9,d:'한자리에서 여섯 번 벤다'},heal:{n:'운기',u:12,c:1.6,m:0,i:10,d:'체력 14%를 채우고 칼에 독을 바른다. 다음 초식은 피해가 1.5배가 된다'},leap:{n:'내려찍기',u:15,c:2.2,m:4.2,i:3,d:'뛰어올라 떼 한가운데를 찍는다'},storm:{n:'먹 폭풍',u:18,c:2.4,m:.75,i:4,d:'적을 빨아들이는 소용돌이를 보낸다'},parry:{n:'되받기',u:23,c:1.6,m:2.8,i:11,d:'자세를 잡고 기다렸다가, 맞는 순간 막아 내고 벤다'},thunder:{n:'벼락',u:28,c:2.4,m:1.9,i:5,d:'벼락 여덟 줄기가 떨어진다'},clone:{n:'분신',u:35,c:3,m:.55,i:6,d:'8초 동안 분신이 함께 싸운다'},flash:{n:'일섬',u:45,c:3.4,m:13,i:7,d:'보이는 모든 적을 한 번에 벤다'},
fire:{n:'불꽃참',c:1.8,m:1.4,j:2,d:'불길이 앞으로 번져 나간다'},ice:{n:'빙결참',c:2,m:2,j:1,d:'얼음 기둥이 줄지어 솟아 적을 얼린다'},poison:{n:'독안개',c:1.8,m:.34,j:7,d:'4초 동안 독안개가 떼를 뒤덮는다'},quake:{n:'땅가르기',c:2,m:2.1,j:10,d:'땅이 갈라지며 앞의 적을 차례로 들이받는다'},tiger:{n:'맹호아',c:2.2,m:6.5,j:4,d:'호랑이가 덮쳐 앞의 적을 할퀸다'},lotus:{n:'연꽃검무',c:2.4,m:1.8,j:5,d:'연꽃 속에서 다섯 번 베며, 벨 때마다 체력을 2% 채운다'},crane:{n:'학익진',c:2.2,m:5,j:6,d:'흰 학이 떼를 가로질러 날아간다'},dragon:{n:'용오름',c:3,m:2.6,j:0,d:'먹빛 용이 솟구쳐 떼를 말아 올리며 여덟 번 문다'},swordrain:{n:'칼비',c:3,m:2.3,j:3,d:'하늘에서 칼 열네 자루가 쏟아진다'},hand:{n:'귀신손',c:3.2,m:12,j:8,d:'땅에서 나온 손이 떼를 한데 움켜쥐고 으스러뜨린다'},moon:{n:'보름달베기',c:3.4,m:11,j:9,d:'달만 한 참격. 우두머리에게는 1.5배로 아프다'},phoenix:{n:'봉황참',c:2.4,m:5.5,j:14,d:'칼끝에서 봉황이 날아올라 떼를 태우며 가로지른다'},meteor:{n:'유성검',c:3.2,m:12,j:15,d:'칼을 치켜들면 유성이 떼 한가운데로 떨어진다'},stars:{n:'북두칠성',c:3.2,m:3,j:11,d:'별 일곱 개가 가장 튼튼한 적에게 차례로 꽂힌다'}};
for(const k in SK)if(!SK[k].u)SK[k].u=1e9;
// 초식 등급. 비급에서 나올 확률과 보유효과를 정한다
const SG={draw:0,spin:0,rush:0,fan:1,flurry:1,fire:1,heal:2,leap:2,parry:2,ice:2,poison:2,quake:2,storm:3,thunder:3,clone:3,tiger:3,lotus:3,crane:3,phoenix:3,flash:4,dragon:4,swordrain:4,hand:4,moon:4,stars:4,meteor:4},SO_=[1,2,4,8,15],SP=[40,32,19,7.5,1.5],SPITY=60;
const skOwn=(k,l)=>SO_[SG[k]]*(1+.2*(l-1));
// 칼 고유 능력: 보물 등급부터. c는 떼, 우두머리에게 얼마나 이로운지(재어 둔 값)
const WP={bolt:{n:'번개',c:[0.2,0.5],a:['thunder','stars','storm'],d:'3번째 공격마다 번개 4줄기'},
blood:{n:'피',c:[0.22,0.28],a:['spin','flurry','swordrain','tiger'],d:'공격 시 출혈 2중첩. 처치하거나 10중첩이 되면 폭발해 주변에 전염'},
shadow:{n:'그림자',c:[0.15,0.4],a:['clone','flash','parry'],d:'그림자 분신 상시 소환. 초식 사용 시 추가 공격'},
ice:{n:'얼음',c:[0.16,0.6],a:['ice','quake','leap','draw'],d:'4번째 공격마다 빙결, 다음 공격에 파쇄 피해'},
fire:{n:'불',c:[0.2,0.5],a:['fire','phoenix','meteor'],d:'공격 시 화상 2중첩. 5중첩이 되면 불기둥 폭발'},
soul:{n:'원혼',c:[0.2,0.42],a:['poison','hand','dragon'],d:'30회 적중마다 원혼 6마리 발사'},
moon:{n:'달',c:[0.2,0.55],a:['moon','rush','crane'],d:'8번째 공격마다 보름달 참격. 우두머리에게 2배'},
wind:{n:'바람',c:[0.32,0.2],a:['fan','lotus','flurry'],d:'공격할수록 공격 속도 증가. 10중첩 시 공격마다 검기 발사'}};
const WB=['moon','soul','soul','ice','blood','shadow','blood','fire','bolt','wind','moon','bolt','fire','blood','fire','moon','bolt','wind','shadow','soul','blood','fire','shadow','wind','soul','moon','ice','shadow','wind','bolt'];
const wpk=i=>i>=30?WB[i-30]:'',wpm=(S,i)=>i<30?0:[1,1.4,1.9,2.5][Math.min(3,tier('sword',i)-3)]*(1+.04*S.gear.sword[i].l)*(i>=55?1+.2*S.star.sword:1);
// 지금 쥔 칼. 우두머리 앞에서는 우두머리 칼로 바꿔 쥔다
const pset=(S,m)=>{const i=S.use?S.use[m]:-1;return i>=0&&S.pr?S.pr[i]:null},psw=(S,m)=>{const p=pset(S,m);return p&&p.s>=0&&S.gear.sword[p.s].h?p.s:-1};
const hsw=S=>{const p=psw(S,'hunt');return p>=0?p:S.eq.sword},bsw=S=>{const p=psw(S,'boss');return p>=0?p:S.sb>=0&&S.gear.sword[S.sb]&&S.gear.sword[S.sb].h?S.sb:hsw(S)};
const mode=()=>G.dg&&G.dg.k==='sn'?'sn':G.boss?'boss':'hunt';
let RX=null;
const csw=S=>{if(!G||G.S!==S)return hsw(S);const m=mode();if(m==='sn'){const p=psw(S,'sn');return p>=0?p:G.dg.sw}return m==='boss'?bsw(S):hsw(S)};
const sval=(S,i,b)=>i<0?0:itm('sword',i,S.gear.sword[i].l,S.star.sword)*(i<30?1:1+WP[wpk(i)].c[b]*wpm(S,i));
function bestS(b){let q=b?(S.sb>=0?S.sb:S.eq.sword):S.eq.sword;S.gear.sword.forEach((g,t)=>{if(g.h&&sval(S,t,b)>sval(S,q,b))q=t});return q}
// 상태: 거는 초식과 노리는 초식이 맞물린다
const ST={bl:{n:'출혈',mx:10,t:5,p:.08,d:'5초 동안 1겹마다 매초 공격력의 8% 피해. 10겹까지 쌓이고, 새로 걸면 시간이 다시 찹니다'},po:{n:'중독',mx:5,t:8,p:.07,d:'8초 동안 1겹마다 매초 공격력의 7% 피해를 주고, 받는 모든 피해가 4%씩 늘어납니다. 5겹까지'},fr:{n:'화상',mx:5,t:4,p:.12,d:'4초 동안 1겹마다 매초 공격력의 12% 피해. 5겹까지'},ic:{n:'빙결',mx:1,t:2.5,d:'작은 적은 1.6초 동안 얼어붙습니다. 걸린 동안 발도, 돌진참, 내려찍기 같은 한 방 초식에 피해 +60%'},ink:{n:'먹물',mx:1,t:6,d:'6초 동안 걸음이 30% 느려집니다'},gap:{n:'빈틈',mx:1,t:4,d:'4초 안에 발도, 돌진참, 내려찍기, 되받기, 일섬을 맞으면 반드시 치명타가 됩니다. 한 번 맞으면 사라집니다'}};
const INFO={draw:{h:'1번',use:[['bl','1겹마다 피해 +15%'],['gap','반드시 치명타']]},spin:{h:'7번',give:[['bl','벨 때마다 1겹']]},rush:{h:'1번',give:[['gap','밀어붙인 적 모두']],use:[['gap','반드시 치명타']]},fan:{h:'5번',give:[['ink','맞은 적 모두']]},flurry:{h:'6번',give:[['bl','벨 때마다 1겹']],use:[['po','피해 +50%']]},heal:{h:'',give:[['po','다음 초식에 맞은 적에게 3겹']]},leap:{h:'1번',use:[['ink','피해 2배, 1초 기절'],['gap','반드시 치명타']]},storm:{h:'17번',give:[['ink','휘말린 적 모두']],etc:'휘말린 적끼리 출혈과 중독이 옮습니다. 가장 많이 쌓인 만큼 똑같이 걸립니다'},parry:{h:'1번',give:[['gap','공격한 적'],['bl','공격한 적에게 4겹']],etc:'막는 동안은 피해를 입지 않고, 막힌 적은 잠시 비틀거립니다'},thunder:{h:'8번',use:[['ink','피해 2배, 가까운 적에게 한 번 더 튐']]},clone:{h:'약 19번',give:[['po','벨 때마다 1겹']]},flash:{h:'1번',use:[['bl',''],['po',''],['ink',''],['gap','반드시 치명타']],etc:'출혈, 중독, 화상, 먹물, 빈틈 하나마다 피해 +60%. 남은 지속 피해를 한꺼번에 터뜨리고 상태를 지웁니다'},fire:{h:'4번',give:[['fr','불길에 닿을 때마다 1겹']]},ice:{h:'3번',give:[['ic','맞은 적 모두']]},poison:{h:'16번',give:[['po','0.25초마다 1겹']]},quake:{h:'4번',use:[['ic','피해 +60%'],['gap','반드시 치명타']],etc:'맞은 적은 0.6초 비틀거립니다'},tiger:{h:'1번',give:[['bl','5겹']],use:[['gap','반드시 치명타']]},lotus:{h:'5번',give:[]},crane:{h:'1번',give:[['gap','맞은 적 모두']]},dragon:{h:'8번',give:[['ink','휘말린 적 모두']],etc:'떼를 가운데로 끌어당깁니다'},swordrain:{h:'14번',give:[['bl','맞을 때마다 1겹']]},hand:{h:'1번',use:[['ic','피해 +60%'],['gap','반드시 치명타']],etc:'떼를 한곳에 모으고 1.5초 붙잡습니다'},moon:{h:'1번',use:[['ic','피해 +60%'],['gap','반드시 치명타']]},phoenix:{h:'1번',give:[['fr','3겹']]},meteor:{h:'1번',give:[['fr','5겹']],use:[['ic','피해 +60%'],['gap','반드시 치명타']]},stars:{h:'7번',use:[['ic','피해 +60%'],['gap','반드시 치명타']]}};
// 활 초식: 검보와 따로 놀고, 적이 멀 때만 저마다의 대기 시간으로 나간다
const BW={},OLDBOW=['multi','rain','pierce','blast','firearrow','icearrow'];
// 연계: 앞뒤로 이어 놓으면 뒤의 초식이 달라진다
const CB={'rush>draw':['섬전','발도가 앞의 적을 모두 벤다'],'crane>rush':['연속돌진','돌진참이 두 배로 아프다'],'draw>flurry':['연환','연환격이 여섯 번에서 열 번으로'],'draw>fan':['십자검기','검기가 두 줄기씩 나간다'],'leap>spin':['지진','회전베기가 두 배로 넓어진다'],'storm>leap':['천근추','내려찍기가 훨씬 넓고 두 배로 아프다'],'spin>thunder':['번개바람','벼락이 두 배로 떨어진다'],'storm>thunder':['뇌우','벼락이 소용돌이에 몰려 1.7배'],'parry>draw':['후발선제','발도가 반드시 치명타, 피해 2.5배'],'flurry>flash':['마무리','체력이 적은 적에게 일섬이 세 배'],'clone>flash':['쌍일섬','일섬이 두 번 나간다'],'heal>parry':['명경지수','되받기가 체력 30%를 더 채운다'],'fire>crane':['불새','학익진이 1.8배'],'ice>quake':['쇄빙','땅가르기가 두 배'],'poison>fire':['독불','불꽃참이 두 배'],'hand>moon':['월식','보름달베기가 두 배'],'dragon>thunder':['용의 벼락','벼락이 1.8배'],'tiger>flurry':['맹호난무','연환격이 1.8배'],'lotus>swordrain':['꽃비','칼비가 1.7배'],'stars>flash':['칠성일섬','일섬이 1.8배']};
const CM={'fire>crane':1.8,'ice>quake':2,'poison>fire':2,'hand>moon':2,'dragon>thunder':1.8,'tiger>flurry':1.8,'lotus>swordrain':1.7,'stars>flash':1.8};
const TIP={1:['도깨비 대왕','가죽이 두꺼워 잔 칼질은 피해가 28%만 들어갑니다. 발도, 돌진참, 내려찍기처럼 한 방이 큰 초식을 쓰십시오. 출혈과 중독은 가죽을 무시합니다.'],2:['구미호','꼬리가 남아 있으면 피해가 30%만 들어갑니다. 네 번 벨 때마다 꼬리가 하나씩 떨어지고, 아홉을 다 베면 8초 동안 1.7배로 아파합니다. 회전베기, 연환격, 먹 폭풍이 좋습니다.'],3:['저승 장군','갑옷 때문에 피해가 55%만 들어가고, 세 번째마다 다섯 배로 아픈 필살을 날립니다. 필살을 되받으면 4초 동안 쓰러져 2.6배로 아파합니다.'],4:['이무기','쓰러뜨리면 허물을 벗고 체력 40%로 한 번 되살아납니다. 되살아난 뒤에는 더 빠릅니다. 두 번 잡을 만큼 공격력이 필요합니다.'],5:['산군','약해질수록 사나워집니다. 체력이 바닥나면 세 배로 아프게 때리고 공격도 빨라집니다. 체력을 넉넉히 올려 두면 편합니다.'],6:['저승사자','세 번째마다 쇠사슬을 던집니다. 맞으면 1.5초 동안 묶여 아무것도 못 합니다. 되받기로 끊으면 4초 동안 쓰러져 두 배로 아파합니다.']};
const SU=[1,1,1,1,10,20,30,40]; // 칸이 열리는 레벨
const EN={imp:{hp:.7,d:.7,v:62,rg:16,w:9,at:.7,cd:1.1},gob:{hp:1.35,d:1.2,v:40,rg:24,w:12,at:.95,cd:1.7},archer:{hp:.9,d:.9,v:42,rg:125,w:9,at:1.1,cd:2.1,sh:1},wisp:{hp:.8,d:1,v:56,rg:70,w:9,at:1,cd:2,sh:1,fly:10},ghost:{hp:1.1,d:1.3,v:70,rg:22,w:10,at:.9,cd:1.5,fly:5},ogre:{hp:5.5,d:2.4,v:32,rg:36,w:20,at:1.25,cd:2.1,big:1},boss1:{hp:(root.H1||70),d:3.2,v:30,rg:54,w:30,at:1.35,cd:1.7,boss:1,big:1,n:'도깨비 대왕'},boss2:{hp:(root.H2||52),d:3,v:44,rg:50,w:26,at:1.1,cd:1.3,boss:1,big:1,n:'구미호'},boss3:{hp:(root.H3||52),d:3.6,v:34,rg:58,w:28,at:1.3,cd:1.5,boss:1,big:1,n:'저승 장군'}};
const nb=()=>root.NE===0?3:6;
Object.assign(EN,{shade:{hp:1.1,d:1,v:44,rg:20,w:11,at:.9,cd:1.5},egg:{hp:.9,d:.9,v:38,rg:115,w:10,at:1.1,cd:2.4,sh:1},soldier:{hp:1.5,d:1.3,v:36,rg:42,w:12,at:.95,cd:1.8},crow:{hp:.6,d:.9,v:95,rg:22,w:11,at:.7,cd:1.6,fly:24},whitebeast:{hp:1,d:1.4,v:120,rg:22,w:16,at:.7,cd:1.3},iron:{hp:5.5,d:2.6,v:26,rg:36,w:22,at:1.3,cd:2.3,big:1},boss4:{hp:(root.H4||34),d:3.1,v:36,rg:54,w:30,at:1.2,cd:1.5,boss:1,big:1,n:'이무기'},boss5:{hp:(root.H5||50),d:2.4,v:44,rg:52,w:28,at:1.1,cd:1.6,boss:1,big:1,n:'산군'},boss6:{hp:(root.H6||48),d:2.8,v:38,rg:66,w:26,at:1.3,cd:1.5,boss:1,big:1,n:'저승사자'}});
for(const k of['shade','egg','soldier','crow','whitebeast','iron'])EN[k].nw=1;
const ZN=[{n:'폐사찰',k:'temple',e:[['imp',5],['gob',4],['archer',2],['shade',3,14],['crow',2,91],['soldier',2,91]]},{n:'대나무숲',k:'bamboo',e:[['imp',2],['wisp',2],['archer',2],['gob',1],['crow',3],['whitebeast',3],['ogre',.5],['iron',.3,121]]},{n:'저승 장터',k:'market',e:[['ghost',3],['wisp',1],['egg',3],['soldier',3],['shade',2],['iron',.7]]}];
// 100층까지는 일정한 비율, 그 뒤는 거듭제곱. 층에 끝이 없어도 숫자가 넘치지 않는다
const gr=(f,b)=>{const e=100*Math.log(b);return Math.pow(b,Math.min(f,100)-1)*Math.pow(Math.max(f,100)/100,e)};
const HP=f=>(EH[f]||1)*(root.H0||190)*gr(f,root.KH||1.21)*(f>50?Math.pow(f/50,root.HX||1):1)*(f>50&&f<100?1-(root.HE==null?.5:root.HE)*Math.sin(Math.PI*(f-50)/50):1),DM=f=>(EZ[f]||1)*(f>58&&f<82?1-.2*Math.sin(Math.PI*(f-58)/24):1)*5*gr(f,root.KD||1.135),CN=f=>3*gr(f,root.KC||1.115),XP=f=>Math.pow(f,1.25);
const need=l=>Math.round((root.X0||250)*Math.pow(l,1.75)),tv=l=>Math.pow(1+l*.09,2.05);
const cost=(k,l)=>Math.ceil((root.C0||6)*TR[k].c*Math.pow(1+l*.1,(root.KT||3.4)*TR[k].g));
const GM=[1,1.7,3,5.6,11],AM=[1,1.35,1.85,2.6,3.8]; // 갑옷은 등급마다 하나뿐이라 빨리 모인다. 그래서 칼보다 완만하다
// 칼은 60자루. 앞 다섯 등급은 10자루씩, 귀물과 천물은 5자루씩
const N={sword:60,armor:5,charm:5},tier=(s,i)=>s!=='sword'?i:i<50?i/10|0:i<55?5:6;
const SV=(()=>{const g=GM.concat(22),v=[];for(let i=0;i<50;i++){const t=i/10|0;v.push(g[t]*Math.pow(g[t+1]/g[t],i%10/10))}for(let i=0;i<10;i++)v.push(i<5?24*Math.pow(1.27,i):190+4*(i-5));return v})();
const itm=(s,i,l,st)=>(s==='sword'?SV[i]:s==='armor'?AM[i]:GM[i])*(i===N[s]-1||(s==='sword'&&i>=55)?(1+.45*(st||0)):1)*(1+.07*l);
// 보유효과: 한 번 얻으면 갖추지 않아도 늘 더해진다
const OA=[1,2,4,7,12,25,50],OB=[0,0,3,5,8,15,30],OK=['cd','bs','gold','xp','hp'],ON={atk:'공격력',cd:'치명타 피해',bs:'우두머리 피해',gold:'엽전 획득',xp:'경험치',hp:'체력'};
const owned=(i,l)=>{const t=tier('sword',i),m=1+.1*l,o={atk:OA[t]*m};if(OB[t])o[OK[i%5]]=OB[t]*m;return o};
const ownAll=S=>{const o={sk:0,atk:0,cd:0,bs:0,gold:0,xp:0,hp:0};S.gear.sword.forEach((g,i)=>{if(g.h){const q=owned(i,g.l);for(const k in q)o[k]+=q[k]}});for(const k in S.sk.lv)if(SG[k]!=null)o.sk+=skOwn(k,S.sk.lv[k]);o.atk+=o.sk;cxAdd(S,o);{const v=coSum(S)+gown(S);o.atk+=v;o.hp+=v}if(rk(S)>=8)for(const k in o)o[k]*=1.5;return o};
const whet=(t,l)=>Math.ceil(4*(t+1)*Math.pow(1+l*.25,1.7));
// 창은 층을 오르며 하나씩 열린다
const UL={hero:1,gear:1,todo:1,box:3,skill:5,cave:7,guard:30},op=k=>top_(S)>=(UL[k]||1);
// 도감: 모을수록 늘 더해지는 힘
const MN={imp:['꼬마 도깨비','떼로 몰려옵니다'],gob:['방망이 도깨비','느리지만 튼튼합니다'],archer:['활 도깨비','멀리서 활을 쏩니다'],wisp:['도깨비불','떠다니며 불덩이를 던집니다'],ghost:['원귀','빠르게 다가와 할큅니다'],ogre:['덩치 도깨비','아주 튼튼하고 아프게 때립니다'],shade:['어둑시니','맞을수록 커지고 아파집니다. 빨리 끝내야 합니다'],egg:['달걀귀신','저주를 던져 3초 동안 피해를 20% 깎습니다'],soldier:['망자 병졸','긴 창으로 먼저 찌릅니다'],crow:['까마귀 요괴','하늘에서 빠르게 덮칩니다'],whitebeast:['장산범','도깨비 가운데 가장 빠릅니다'],iron:['불가사리','잔 칼질을 튕겨 냅니다. 숫돌을 떨어뜨립니다']};
const MS=['gold','xp','hp','atk'],MK_=Object.keys(MN),XA=[5,10,20,35,60,100,200],XJ=[100,150,200,300,500,1000,2000];
const mth=t=>nice(100*Math.pow(4,t)),bth=t=>t?nice(5*Math.pow(2.8,t-1)):1;
const cxAdd=(S,o)=>{const c=S.cx;if(!c)return;for(const T in c.s)o.atk+=XA[T];for(const k in c.m)o[MS[MK_.indexOf(k)%4]]+=2*c.m[k];for(const b in c.b)o.bs+=3*c.b[b]};
// 환생 단계: 횟수가 쌓이면 칭호와 능력이 붙는다
const RK=[{n:0,t:'무명 검객'},{n:1,t:'떠돌이 검객',d:'공격력과 체력 +30%'},{n:3,t:'이름난 검객',d:'의뢰로 받는 옥구슬 +50%'},{n:5,t:'도깨비 사냥꾼',d:'우두머리 제한 시간 10초 늘어남'},{n:8,t:'혼불지기',d:'환생할 때 받는 혼불 +30%'},{n:12,t:'밤을 걷는 검객',d:'자리 비운 보상이 18시간까지 쌓임'},{n:18,t:'달빛 검객',d:'쓰러질 때 층마다 한 번 체력 30%로 버팀'},{n:25,t:'저승 길잡이',d:'공격력과 체력 2배'},{n:40,t:'먹의 화신',d:'보유효과 1.5배'},{n:60,t:'조선제일검',d:'공격력과 체력 2배 더'}];
const rk=S=>RK.filter(q=>(S.rn||0)>=q.n).length-1,tlm=()=>rk(S)>=3?55:45,rkm=S=>{const a=rk(S);return(1+.05*(S.rn||0))*(a>=1?1.3:1)*(a>=7?2:1)*(a>=9?2:1)};
// 환생: 층, 수련, 레벨을 내려놓고 혼불로 영구히 강해진다
const RB={atk:{n:'검기',d:'공격력',v:.12},hp:{n:'근골',d:'체력',v:.12},gold:{n:'재물',d:'엽전 획득',v:.12},xp:{n:'깨달음',d:'경험치 획득',v:.12},night:{n:'밤눈',d:'자리 비운 보상',v:.08},step:{n:'축지',d:'환생 뒤 시작하는 층',v:3}};
const RF=30,rcost=k=>Math.ceil(2+S.rb[k]*1.5+Math.pow(S.rb[k],1.6)*.35),soul=f=>f<=RF?0:RATE*Math.floor(3*Math.pow(f/10,1.45)*(S&&rk(S)>=4?1.3:1));
const GIFT=[50,50,60,60,80,80,150].map(v=>v*RATE);
const SHOP={jc:{n:'옥구슬 30개',get:'jade',q:30,pay:'coin',h:.5,mx:3},jw:{n:'옥구슬 20개',get:'jade',q:20,pay:'whet',c:40,mx:3},pt:{n:'비급 1권',get:'pt',q:1,pay:'coin',h:1,mx:2},wh:{n:'숫돌 30개',get:'whet',q:30,pay:'coin',h:.35,mx:5}};for(const k in SHOP){const q=SHOP[k];q.q*=RATE;q.n=q.n.replace(/\d+/,v=>(v*RATE).toLocaleString())}
const today=()=>{const d=new Date;return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
// 예전 저장에 없는 칸을 채운다
function upgrade(S){let o=0;if(S.gear.sword.length<60){const a=S.gear.sword;S.gear.sword=Array.from({length:60},(_,i)=>i<50&&i%10===0&&a[i/10]?a[i/10]:{c:0,l:0,h:0});const st=S.star.sword||0;if(S.eq.sword>=0)S.eq.sword*=10;if(st){let k=40;while(k<59&&SV[k]<11*Math.pow(1.45,st))k++;const g=S.gear.sword[k];g.h=1;g.l=a[4].l;if(S.eq.sword===40)S.eq.sword=k;S.star.sword=0}S.box*=3;S.pity*=3;S.sw=1}if(S.top==null){S.top=S.best;o=S.best>1?1:0;if(o){S.f=Math.max(1,Math.floor(S.best*.5));S.hold=1}}S.rb=S.rb||{};for(const k in RB)S.rb[k]=S.rb[k]||0;S.soul=S.soul||0;S.rn=S.rn||0;S.buy=S.buy||{};S.att=S.att||0;S.xr=S.xr||0;S.tk=S.tk||0;S.ct=S.ct||{kill:S.kills,box:S.box};S.dc=S.dc||{};S.dq=S.dq||{};S.dgN=S.dgN||{};S.dlv=S.dlv||{};for(const k in DG)S.dlv[k]=S.dlv[k]||0;S.co=S.co||{h:{},w:-1};S.cloth=S.cloth||0;if(S.am==null)S.am=1;S.pty=S.pty||{sword:S.pity||0,armor:0,charm:0};S.sn=S.sn||{id:0,b:0,l:0};S.snN=S.snN||0;S.dpr=S.dpr||{};S.dfp=S.dfp||{};S.dlo=S.dlo||{};if(S.bkr==null)S.bkr=Math.max(S.top||1,S.best)>50?50:Math.max(S.top||1,S.best)>30?30:Math.max(S.top||1,S.best)>10?10:0;S.ac=S.ac||{};S.mk=S.mk||{};S.bb=S.bb||{};S.cx=S.cx||{s:{},m:{},b:{}};S.ps=S.ps||[0,0,0];if(!S.ul){S.ul={};for(const k in UL)if(Math.max(S.top||1,S.best)>=UL[k])S.ul[k]=1}if(S.ab==null){S.ab=1;S.me=1;S.mb=S.top>10?1:0}return o}
function newDay(){const d=today();if(S.day!==d){S.day=d;S.dc={};S.dq={};S.dgN={};S.buy={};S.got=0;S.bossN=0;S.freeN=0;S.snN=0;return true}return false}
// 코스튬: 갖고만 있으면 공격력과 체력이 오른다. g 등급, f 얻는 층, s 시즌
const CO=[['쪽빛 무명옷',10,'#5f86c9'],['황토 무명옷',20,'#c9934a'],['쑥색 무명옷',30,'#86a063'],['먹색 무명옷',40,'#5a5a66'],['감물 무명옷',50,'#b0653a'],['잿빛 무명옷',60,'#9a9a96'],['팥색 무명옷',80,'#8f4a55'],['누런 무명옷',100,'#c9bb7e']].map(([n,f,c])=>({n,f,c,g:0})).concat([['동백 도포','#e0465a','#f2c14a'],['눈꽃 도포','#bfe6ff','#4a78d8'],['매화 도포','#ffb0c8','#a8375f'],['대숲 도포','#5fc27a','#f2e6b0'],['노을 도포','#ff9a4a','#7a3fb0'],['달밤 도포','#7a72e0','#ffe08a']].map(([n,c,b],s)=>({n,c,b,s,g:1})));
CO.push(...[['순라군',1],['선비',1],['무관',2],['산사내',2],['호피 장수',3],['밤의 자객',3],['저승차사',4],['금룡 검성',4],['보부상',1],['의녀',1],['뱃사공',1],['푸른 여무사',2],['암행어사',2],['검무 무희',2],['무녀 검객',2],['파계승',2],['구미호',5],['천룡장',5],['도깨비 대왕',5],['월궁 선녀',5]].map(([n,g],i)=>({n,g,a:i+1})));
const COG=[{a:2,u:.3,mx:10,c:1},{a:4,u:.5,mx:15,c:1.5},{a:6,u:.6,mx:15,c:2},{a:9,u:.8,mx:15,c:3},{a:13,u:1,mx:15,c:4},{a:18,u:1.4,mx:15,c:6},{a:25,u:1.8,mx:15,c:8}],coV=(i,l)=>{const q=COG[CO[i].g];return Math.round((q.a+q.u*l)*10)/10},coC=(i,l)=>Math.round((4+.8*l*l)*COG[CO[i].g].c),coSum=S=>{let v=0;if(S.co)for(const i in S.co.h)v+=coV(i,S.co.h[i]);return Math.round(v*10)/10};
function coGive(q){let n=null;CO.forEach((c,i)=>{if(c.f&&top_(S)>c.f&&S.co.h[i]==null){S.co.h[i]=0;n=i}});if(n!=null){re();if(!q)ev('co',{i:n})}return n}
function coUp(i){const l=S.co.h[i];if(l==null||l>=COG[CO[i].g].mx||S.cloth<coC(i,l))return false;S.cloth-=coC(i,l);S.co.h[i]++;re();return true}
// 옷 뽑기: 하루 한 번 무료. 겹치면 옷감
const COD=bst([0,80,16,3.35,.5,.15],100),COX=[0,6,20,70,240,600,900],COP=40,COL=300,coC2=n=>n>1?1000:120;
function coDraw(n,free){newDay();if(free){if(S.buy.cf)return null;S.buy.cf=1;n=1}else{const c=coC2(n);if(S.jade<c)return null;S.jade-=c}const r=[];for(let j=0;j<n;j++){let x=Math.random()*100,t=1;S.cop=(S.cop||0)+1;for(let g=5;g>1;g--){if(x<COD[g]){t=g;break}x-=COD[g]}S.col=(S.col||0)+1;if(S.col>=COL&&t<5)t=5;else if(S.cop>=COP&&t<3)t=3;if(t>=5)S.col=0;if(t>=3)S.cop=0;const L0=CO.map((q,i)=>i).filter(i=>CO[i].a&&CO[i].g===t),L1=t>4?L0.filter(i=>S.co.h[i]==null):L0,i=pick(L1.length?L1:L0),nw=S.co.h[i]==null;let c=0;if(nw)S.co.h[i]=0;else{c=COX[t]*RATE;S.cloth+=c}r.push({i,t,nw,c})}did('cod',n);re();return r}
function coWear(i){if(i<0||S.co.h[i]!=null)S.co.w=i}
// 첫 능력 칼
function firstS(){if(S.gear.sword.slice(30).some(g=>g.h))return null;const i=30+(Math.random()*10|0);S.gear.sword[i].h=1;return i}
const SM_=.65,NM_=.28,NB_=[.38,.38,.38,.38,.38,.38],BK_=[.095,.25,.27,.27,.27,.27];
const fresh=g=>{const gear={},eq={};for(const s of SK_){gear[s]=Array.from({length:N[s]},()=>({c:0,l:0,h:0}));eq[s]=-1}for(const s of['sword','armor']){gear[s][0].h=1;eq[s]=0}return{v:1,g:g||'m',wp:'sword',f:1,best:1,hold:0,coin:0,jade:0,whet:0,pt:0,lvl:1,xp:0,tr:{atk:0,hp:0,as:0,cc:0,cd:0,gold:0},gear,eq,star:{sword:0,armor:0,charm:0},sg:1,sp:0,sk:{lv:{draw:1,spin:1,rush:1},c:{}},book:{hunt:['spin','rush','draw','spin'],boss:['rush','draw','spin','draw']},seen:{},box:0,pity:0,rate:0,top:1,last:Date.now(),tut:0,time:0,kills:0,dead:0,auto:1,ab:1,mb:0,me:0,mk:{},bb:{},cx:{s:{},m:{},b:{}},ul:{},ps:[0,0,0],co:{h:{},w:-1},cloth:0,jf:1,am:1,mw:0,pty:{sword:0,armor:0,charm:0},fs:0,bkr:0,sn:{id:0,b:0,l:0},snN:0,dpr:{},dfp:{},dlo:{}}};
function stats(S){const gp=k=>gpas(S,k),gw=1;const E=k=>k==='sword'?csw(S):S.eq[k],g=k=>E(k)<0?1:itm(k,E(k),S.gear[k][E(k)].l,S.star[k]),O=ownAll(S),o=k=>1+O[k]/100,L=1+.04*(S.lvl-1),t=S.tr,ch=g('charm'),B=S.rb||{},rb=k=>1+(B[k]||0)*RB[k].v;return{bs:o('bs'),xp:RATE*rb('xp')*o('xp'),atk:10*tv(t.atk)*L*g(S.wp)*rb('atk')*o('atk')*rkm(S),hp:95*tv(t.hp)*L*g('armor')*rb('hp')*o('hp')*rkm(S)*(1+gp('cheongryong')),as:1+.01*t.as,cc:.05+.005*t.cc,cd:1.6+.03*t.cd+(ch-1)*.12+O.cd/100+2*gp('samjok'),gold:RATE*(1+.04*t.gold)*(1+(ch-1)*.35)*rb('gold')*o('gold')*(1+1.5*gp('dukkeobi'))}}
const power=S=>{const s=stats(S);const c=csw(S),e=hsw(S),q=e<0||c<0?1:sval(S,e,0)/itm('sword',c,S.gear.sword[c].l,S.star.sword);return Math.round(s.atk*q*s.as*(1+s.cc*(s.cd-1))*8+s.hp*.8)};
// 예전 비기 칸을 검보로 옮긴다
const top_=S=>Math.max(S.top||1,S.best),lvtop=S=>Math.max(S.tlv||1,S.lvl);
function toBook(S){if(S.book)return 0;const n=SU.filter(u=>lvtop(S)>=u).length;for(const k in SK)if(top_(S)>=SK[k].u&&!S.sk.lv[k])S.sk.lv[k]=1;const o=((S.sk.on||{}).sword||[]).filter(k=>SK[k]);S.book={hunt:[],boss:[]};delete S.sk.on;S.seen={};const K=rec(S,'hunt');S.book.hunt=o.concat(K.filter(k=>!o.includes(k))).slice(0,n);S.book.boss=rec(S,'boss');return 1}
const nextBoss=S=>((Math.ceil(S.best/10)-1)%nb()+nb())%nb()+1;
const RT=[{"draw":0.93,"spin":0.67,"rush":1.45,"fan":0.83,"flurry":0.81,"heal":0.5,"leap":0.79,"storm":1.36,"parry":1,"thunder":1.54,"clone":1.05,"flash":1.18,"fire":0.71,"ice":0.65,"poison":0.9,"quake":0.81,"tiger":0.98,"lotus":0.86,"crane":1.61,"dragon":1.16,"swordrain":1.03,"hand":1.1,"moon":1.08,"phoenix":1.24,"meteor":1.13,"stars":1.42},{"draw":0.8,"spin":0.87,"rush":1.02,"fan":0.8,"flurry":1,"heal":0.78,"leap":0.77,"storm":0.8,"parry":1.77,"thunder":1.19,"clone":1.02,"flash":1.28,"fire":0.7,"ice":0.81,"poison":1.01,"quake":0.78,"tiger":1.14,"lotus":0.87,"crane":0.89,"dragon":1.27,"swordrain":1.46,"hand":1.08,"moon":1.28,"phoenix":0.79,"meteor":1.16,"stars":1.31},{"draw":0.83,"spin":0.89,"rush":1.04,"fan":0.82,"flurry":1.09,"heal":0.79,"leap":0.81,"storm":0.82,"parry":1.8,"thunder":1.19,"clone":1,"flash":1.35,"fire":0.75,"ice":0.85,"poison":1.02,"quake":0.82,"tiger":1.18,"lotus":0.91,"crane":0.88,"dragon":1.32,"swordrain":1.45,"hand":1.17,"moon":1.31,"phoenix":0.84,"meteor":1.26,"stars":1.34},{"draw":0.77,"spin":0.86,"rush":1.02,"fan":0.8,"flurry":1.03,"heal":0.77,"leap":0.77,"storm":0.81,"parry":2.22,"thunder":1.24,"clone":1,"flash":1.36,"fire":0.73,"ice":0.84,"poison":1,"quake":0.81,"tiger":1.16,"lotus":0.86,"crane":0.87,"dragon":1.36,"swordrain":1.42,"hand":1.12,"moon":1.29,"phoenix":0.85,"meteor":1.2,"stars":1.36},{"draw":0.84,"spin":0.86,"rush":1.05,"fan":0.82,"flurry":1.04,"heal":0.8,"leap":0.76,"storm":0.82,"parry":1.76,"thunder":1.17,"clone":1,"flash":1.34,"fire":0.74,"ice":0.78,"poison":1.01,"quake":0.79,"tiger":1.12,"lotus":0.89,"crane":0.89,"dragon":1.32,"swordrain":1.46,"hand":1.15,"moon":1.28,"phoenix":0.81,"meteor":1.22,"stars":1.31},{"draw":0.81,"spin":0.89,"rush":1.01,"fan":0.79,"flurry":1.01,"heal":0.77,"leap":0.77,"storm":0.81,"parry":1.77,"thunder":1.15,"clone":1,"flash":1.32,"fire":0.73,"ice":0.82,"poison":1,"quake":0.8,"tiger":1.1,"lotus":0.86,"crane":0.88,"dragon":1.28,"swordrain":1.41,"hand":1.04,"moon":1.27,"phoenix":0.79,"meteor":1.12,"stars":1.32},{"draw":0.8,"spin":0.86,"rush":1.02,"fan":0.79,"flurry":1,"heal":0.79,"leap":0.77,"storm":0.84,"parry":2.24,"thunder":1.2,"clone":1.02,"flash":1.32,"fire":0.71,"ice":0.79,"poison":1.01,"quake":0.8,"tiger":1.15,"lotus":0.87,"crane":0.87,"dragon":1.35,"swordrain":1.46,"hand":1.15,"moon":1.35,"phoenix":0.83,"meteor":1.19,"stars":1.39}];
// 모의 실행으로 잰 점수로 고르고, 연계가 이어지게 줄 세운다
function rec(S,w,bn){const n=SU.filter(u=>lvtop(S)>=u).length,T=RT[w==='hunt'?0:bn||nextBoss(S)]||{},P=[];for(const k in SK)if(S.sk.lv[k]){const sr=RX||(G&&G.dg&&G.dg.r),wk=wpk(RX?snPick():sr?csw(S):w==='boss'?bsw(S):hsw(S)),v=(T[k]||.1)*(sr&&WP[sr.g].a.includes(k)?2:sr&&WP[sr.b].a.includes(k)?.5:1)*(wk&&WP[wk].a.includes(k)?1.3:1)*(1+.16*(S.sk.lv[k]-1));P.push([v,k])}P.sort((a,b)=>b[0]-a[0]);const r=[];while(r.length<n&&P.length){let b=0,m=-1;P.forEach((q,i)=>{const v=q[0]*(r.some(k=>CB[k+'>'+q[1]]||CB[q[1]+'>'+k])?1.12:1);if(v>m){m=v;b=i}});r.push(P.splice(b,1)[0][1])}return r}
let S=null,G=null;const ev=(k,o)=>{if(G.ev.length<200)G.ev.push(Object.assign({k},o))};
// 활이 있던 때의 저장을 옮긴다. 활은 숫돌로, 활 비기에 쓴 비급은 돌려준다
function migrate(S){if(!S.gear.bow)return 0;let w=0,b=0;S.gear.bow.forEach((g,t)=>{if(g.h)w+=(1+g.c)*[1,3,10,40,200][t];for(let i=0;i<g.l;i++)w+=whet(t,i)});w+=(S.star.bow||0)*600;for(const k of['multi','rain','pierce','blast']){for(let i=1;i<(S.sk.lv[k]||0);i++)b+=1+(i/5|0);delete S.sk.lv[k]}delete S.gear.bow;delete S.eq.bow;delete S.star.bow;delete S.sk.on.bow;S.wp='sword';S.whet+=w;S.pt+=b;return{w,b}}
function make(save){S=save;if(S.hold&&S.f>1&&S.f%10===0)S.f--;S.g='m';if(S.sb==null)S.sb=-1;if(!S.pr){S.pr=prNew();S.use={hunt:-1,boss:-1,sn:-1};if(S.ab===0){const u=a=>[...new Set(a||[])].filter(k=>SK[k]);S.pr[0]={n:PRN[0],s:-1,b:u(S.book.hunt)};S.pr[1]={n:PRN[1],s:-1,b:u(S.book.boss)};S.use.hunt=0;S.use.boss=1}(S.ps||[]).forEach((q,i)=>{if(q&&i<2)S.pr[3+i].b=[...new Set(q.h||[])].filter(k=>SK[k])});S.ab=1}if(S.jf==null)S.jf=1;const up=upgrade(S);newDay();if(S.tlv==null)S.tlv=S.lvl;const mg=migrate(S),tb=toBook(S);if(!S.sg){for(const Q of[SK,BW])for(const k in Q)if(top_(S)>=Q[k].u&&!S.sk.lv[k])S.sk.lv[k]=1;S.sk.c={};S.sp=0;S.sg=1}let bk=0;for(const k of OLDBOW)if(S.sk.lv[k]){bk+=1+((S.sk.c||{})[k]||0);for(let i=1;i<S.sk.lv[k];i++)bk+=1+(i/3|0);delete S.sk.lv[k];if(S.sk.c)delete S.sk.c[k]}S.pt+=bk;AB={};G={lh:{},lp:{},lb:{},lt:0,rv:0,bk,bc:Object.fromEntries(Object.keys(BW).map(k=>[k,0])),bg:0,S,up,t:0,ev:[],en:[],pr:[],zn:[],p:{x:0,z:8,f:1,hp:1,mhp:1,b:0,an:'idle',at:0,ad:1,cb:0,dc:0,si:0,br:.5,pv:null,bf:1,hs:[]},later:[],cl:[],cdn:{},w:null,rs:0,rx:0,rt:0,fl:0,stop:0};re();G.p.hp=G.p.mhp;floor(1);G.mg=mg;G.tb=tb;for(const w of['hunt','boss'])S.book[w]=S.book[w].slice(0,slots());fill();const o3=()=>0;if(!S.gq||!(S.gqv>=2)){if(S.gq)S.gq=S.best>10?{i:Math.max(G0.length-1,S.gq.i-1),k:'kill',to:0,n:1}:null;guide()}else if(S.gqv<3&&S.gq.k.slice(0,2)==='t_'){S.gq.i--;guide()}S.gqv=3;gInit();if(S.egg==null)S.egg=0;S.pr.forEach((q,i)=>{if(q.n===['사냥','우두머리','도전'][i])q.n=PRN[i]});coGive(1);if(S.top>10&&!S.fs){firstS();S.fs=1};S.qv=1;let gf=0;if(!S.v3){S.v3=1;if(S.best>5||S.rn){gf=1;S.jade+=1000;S.tk+=50;S.pt+=50;S.f=Math.max(1,Math.floor(S.best*.7));S.hold=1;floor(1)}}G.gf=gf;return G}
function re(){const o=G.p.mhp;G.st=stats(S);{const c=csw(S),k=wpk(c);if(!G.w||G.w.i!==c){G.p.wc=G.p.ws=G.p.wv=0;G.p.wt=0;G.cl=G.cl.filter(c=>!c.pm)}G.w={i:c,k,m:wpm(S,c)}}G.p.mhp=G.st.hp;if(G.p.mhp>o)G.p.hp+=G.p.mhp-o;G.p.hp=Math.min(G.p.hp,G.p.mhp)}
function floor(first){const f=S.f;G.zone=((f-1)/30|0)%3;G.boss=f%10===0;G.bi=((f/10|0)-1)%nb()+1;re();const p=G.p;if(first||G.boss||G.wb){p.pv=null;p.br=.4;if(first||G.boss)G.cdn={}}G.wb=G.boss;G.wv=0;G.wn=G.boss?1:(f<4?7:10);G.wt=first?.6:.2;G.tl=G.boss?tlm():0;if(G.boss)G.lb={};if(first||G.boss){G.rv=0;G.rg=0}G.dn=0;if(first||G.boss)G.p.hp=G.p.mhp;ev('floor',{f,boss:G.boss,zn:ZN[G.zone].n,first})}
function spawn(){const f=S.f,p=G.p;G.wv++;if(G.boss){add('boss'+G.bi,p.x+210,8);return}const z=ZN[G.zone].e.filter(q=>!(q[2]>f)&&(root.NE!==0||!EN[q[0]].nw)),tot=z.reduce((a,b)=>a+b[1],0),n=Math.round(R(6,9));let ogre=0;for(let i=0;i<n;i++){let x=Math.random()*tot,k='imp';for(const[q,w]of z){if((x-=w)<0){k=q;break}}if((k==='ogre'||k==='iron')&&ogre++)k='gob';add(k,p.x+R(185,215)+i*R(7,15),R(0,17))}}
function add(k,x,z){const b=EN[k],f=G.dg?G.dg.f:S.f,h=HP(f)*b.hp*(b.boss&&!G.dg&&f===10?(root.HB||.5):1);G.en.push({k,b,x,z,hp:h,mhp:h,d:DM(f)*b.d,st:'run',t:0,cd:R(.1,.7),kx:0,hit:0,s:{bl:0,po:0,fr:0,ic:0,ink:0,gap:0},T:{bl:0,po:0,fr:0,ic:0,ink:0,gap:0},dt:.5,n:Math.random()*2,tail:9,tc:0,ex:0,stun:0,ac:0,off:R(0,b.boss?4:22),f:-1})}
const live=()=>G.en.filter(e=>e.st!=='die');
function put_(e,k,n){const s=ST[k];e.s[k]=Math.min(s.mx,e.s[k]+(n||1));e.T[k]=s.t}
const PG={fire:['fr',1],ice:['ic',1],poison:['po',1],tiger:['bl',5],crane:['gap',1],dragon:['ink',1],swordrain:['bl',1],phoenix:['fr',3],meteor:['fr',5]};
function give(e,a,n){put_(e,a,n);if(a==='ic'&&!e.b.boss)e.stun=Math.max(e.stun,1.6)}
function tip(e,t){if(!(G.tpT>G.t)){G.tpT=G.t+.45;ev('tip',{x:e.x,z:e.z,t,big:e.b.big})}}
const lg=(k,d)=>{const L=G.dg?null:G.boss?G.lb:G.lh;if(L)L[k]=(L[k]||0)+d};
function wound(e,d){lg('dot',Math.min(d,Math.max(0,e.hp)));e.hp-=d;ev('dot',{x:e.x,z:e.z,d,big:e.b.big,po:e.s.po>e.s.bl,fr:e.s.fr>e.s.bl});if(e.hp<=0)die(e)}
const p_cu=()=>G.p.cu>0;
function hurt(e,m,o){if(e.st==='die')return;o=o||{};const k=o.sk,q=e.s;let boom=0;const W=G.w,wa=k&&k[0]==='w'&&k[1]==='_';if(G.dg&&G.dg.r){const q=G.dg.r,h=c=>wa?k.slice(2)===c:k&&WP[c].a.includes(k);if(h(q.g))m*=2;else if(h(q.b))m*=.5}if(G.gk){const v=GPV[gst(S,G.gk)];if(G.gk==='sapsal'&&!e.b.boss)m*=1+v;else if(G.gk==='baekho'&&e.b.boss)m*=1+v}if(W&&W.k&&!wa){if(k&&WP[W.k].a.includes(k))m*=1.3;if(W.k==='soul')soulUp()}
 if(q.po)m*=1+.04*q.po;if(q.ic&&o.hv){m*=1.6;tip(e,'빙결 +60%')}if(k==='moon'&&e.b.boss)m*=1.5;
 if(o.hv&&q.gap){o=Object.assign({},o,{cr:1});q.gap=0;tip(e,'빈틈!')}
 if(k==='draw'&&q.bl){m*=1+.15*q.bl;tip(e,'출혈 '+q.bl+'겹')}
 if(k==='flurry'&&q.po){m*=1.5;tip(e,'중독 +50%')}
 if(k==='leap'&&q.ink){m*=2;if(!e.b.boss)e.stun=Math.max(e.stun,1);tip(e,'먹물 2배')}
 if(k==='thunder'&&q.ink){m*=2;tip(e,'먹물 2배')}
 if(k==='flash'){const n=['bl','po','fr','ink'].filter(a=>q[a]).length+(o.cr?1:0);m*=1+.6*n;boom=G.st.atk*(q.bl*ST.bl.p*e.T.bl+q.po*ST.po.p*e.T.po+q.fr*ST.fr.p*e.T.fr);if(n)tip(e,'상태 '+n+'개 폭발');q.bl=q.po=q.fr=q.ink=0}const s=G.st,cr=o.cr||Math.random()<s.cc;let d=s.atk*m*(cr?s.cd:1)*R(.9,1.1)*(e.b.boss?s.bs:1);if(e.k==='boss3')d*=e.stun>0?2.6:.55;if(p_cu())d*=.8;if(e.k==='iron'&&!o.hv)d*=.6;if(e.k==='boss6'&&e.stun>0)d*=2;if(e.k==='shade')e.gr=Math.min(1,(e.gr||0)+.05);if(e.k==='boss1'&&!o.hv){d*=root.B1||.28;if(!(e.ms>0)){e.ms=1.2;ev('word',{x:e.x,t:'얕다'})}}if(e.k==='boss2'){if(e.tail>0){d*=root.B2||.3;if(++e.tc>=4){e.tc=0;e.tail--;ev('tail',{x:e.x,n:e.tail});if(!e.tail){e.ex=8;ev('word',{x:e.x,t:'꼬리를 모두 베었다',g:1})}}}else d*=1.7}lg(k||'basic',Math.min(d+boom,Math.max(0,e.hp)));e.hp-=d+boom;e.hit=.1;if(k==='spin'||k==='flurry')put_(e,'bl');if(k==='rush')put_(e,'gap');if(k==='fan')put_(e,'ink');if(k==='clone')put_(e,'po');if(k==='storm')put_(e,'ink');if(PG[k])give(e,PG[k][0],PG[k][1]);if(BW[k])give(e,BW[k].a,BW[k].an);if(k==='quake'&&!e.b.boss)e.stun=Math.max(e.stun,.6);if(G.p.vk&&k===G.p.vk&&!G.p.vs.includes(e)){G.p.vs.push(e);put_(e,'po',3)}const kb=(o.kb==null?60:o.kb)*(e.b.boss?.05:e.b.big?.3:1);e.kx+=(o.dir||Math.sign(e.x-G.p.x)||1)*kb;ev('hit',{x:e.x,z:e.z,h:e.b.big?46:26,d,cr,big:e.b.big});if(e.hp<=0)die(e)}
function die(e){if(e.k==='boss4'&&!e.molt){e.molt=1;e.hp=e.mhp*.4;e.stun=0;for(const a in e.s)e.s[a]=0;ev('word',{x:e.x,t:'허물을 벗었다'});ev('molt',{x:e.x,z:e.z});return}if(e.k==='iron'&&!G.dg&&Math.random()<.4){const w=(2+(S.f/10|0))*RATE;S.whet+=w;ev('whet',{x:e.x,z:e.z,w})}if(G.w&&G.w.k==='blood'&&e.s.bl&&!e.b.boss)pop_(e);e.st='die';e.t=0;S.kills++;did('kill',1);S.mk[e.k]=(S.mk[e.k]||0)+1;if(e.b.boss)did('boss',1);if(G.gk)gXp(e.b.boss?15:e.b.big?3:1);if(G.dg)G.dg.c++;const O=G.dg?0:1,c=O*CN(S.f)*(e.b.boss?30:e.b.big?4:1)*G.st.gold*R(.85,1.15),x=O*XP(S.f)*(e.b.boss?20:e.b.big?3:1)*G.st.xp;G.rx+=x;S.coin+=c;G.rs+=c;S.xp+=x;ev('kill',{x:e.x,z:e.z,c,big:e.b.big,boss:e.b.boss});while(S.xp>=need(S.lvl)){S.xp-=need(S.lvl);{const sn=slots();S.lvl++;S.pt+=RATE;S.tlv=lvtop(S);re();G.p.hp=G.p.mhp;ev('lvl',{});if(slots()>sn){fill();ev('slot',{n:slots()})}}}if(O&&!e.b.boss&&Math.random()<.008){S.jade+=2*RATE;ev('jade',{q:2*RATE,x:e.x,z:e.z})}}
// ── 수호령: 싸울 때는 한 마리만. 사냥, 우두머리, 도전의 굴마다 따로 고른다
const GU={sapsal:{n:'삽살개',e:'blue',w:'wind',cd:12,m:5,r:'떼 사냥',a:'몰이 사냥',d:'다음 무리까지 불러들이고 화면 끝까지 달리며 모두 물어뜯음. 귀신에게 피해 2배',p:'이동 속도와 잡몹 피해 증가',g:'귀신불 삽살개 두 마리가 함께 달림'},
 samjok:{n:'삼족오',e:'red',w:'bolt',cd:10,m:8.5,r:'한곳에 큰 피해',a:'해의 불깃',d:'적이 가장 많이 뭉친 곳에 불깃을 터뜨림. 덩치와 우두머리는 계속 불탐',p:'치명타 피해 증가',g:'잠시 뒤 붉은 해가 한 번 더 떨어짐'},
 haetae:{n:'해태',e:'red',w:'fire',cd:13,m:4,r:'버티기',a:'옥빛 방패',d:'방패를 펼쳐 6초 동안 피해를 대신 막음',p:'받는 피해 감소',g:'방패가 막은 만큼 주변의 적을 때림'},
 dukkeobi:{n:'금두꺼비',e:'gold',w:'soul',cd:12,m:4.5,r:'재물',a:'엽전 벼락',d:'엽전을 뿜어 앞의 적을 때리고 엽전을 더 얻음',p:'엽전 획득 증가',g:'가끔 옥구슬도 뱉음. 하루 30개까지'},
 baekho:{n:'백호',e:'gold',w:'moon',cd:9,m:10,r:'우두머리 사냥',a:'산군의 이빨',d:'가장 튼튼한 적에게 뛰어올라 물어뜯음. 체력이 적은 적일수록 아픔',p:'우두머리 피해 증가',g:'물어서 쓰러뜨리면 곧바로 한 번 더 뜀'},
 cheongryong:{n:'청룡',e:'blue',w:'ice',cd:14,m:3.5,r:'회복',a:'단비',d:'비구름을 불러 체력을 회복하고 앞의 적을 물줄기로 때림',p:'최대 체력 증가',g:'쓰러지면 층마다 한 번 되살림'}},GK=Object.keys(GU);
const GSN=['','새끼','성체','수호신'],GCAP=[0,20,40,100],GUP=[0,{l:10,c:2},{l:30,c:5}],GPV=[0,.10,.16,.24],GMS=[0,1,1.5,2.2],GU0=30,EH_=[1,8],ES=20;
const gneed=l=>Math.round(60*Math.pow(1.12,l)),gsl=()=>[30,50,70].filter(f=>top_(S)>=f).length;
const gbest={hunt:['sapsal','samjok','dukkeobi','baekho','cheongryong','haetae'],boss:['baekho','samjok','haetae','cheongryong','sapsal','dukkeobi'],sn:['samjok','baekho','cheongryong','haetae','sapsal','dukkeobi']};
const gfor=(S,m)=>{const L=S.gu;if(!L)return null;if(L.u[m]&&L.h[L.u[m]])return L.u[m];const O=GK.filter(k=>L.h[k]);if(!O.length)return null;const v=k=>GMS[L.h[k].s]*(1+.04*L.h[k].l)*(1.6-.12*gbest[m].indexOf(k));return O.sort((a,b)=>v(b)-v(a))[0]};
const gcur=S=>gfor(S,G&&G.S===S?mode():'hunt'),gst=(S,k)=>k&&S.gu.h[k]?S.gu.h[k].s:0,gpas=(S,k)=>{const q=gcur(S);return q===k?GPV[gst(S,q)]:0};
const gown=S=>S.gu?GK.reduce((a,k)=>a+(S.gu.h[k]?S.gu.h[k].s:0),0):0;
const gpair=S=>{const k=gcur(S),i=csw(S);return!!k&&i>=0&&wpk(i)===GU[k].w},gm=()=>{const k=G.gk,q=S.gu.h[k];return GU[k].m*GMS[q.s]*(1+.04*q.l)*(gpair(S)?1.3:1)*(root.GM||1)};
function gInit(){const L=S.gu=S.gu||{h:{},e:[],w:{},u:{},g:0,j:0};if(!L.g&&top_(S)>=GU0){L.g=1;L.f=1;const c=['blue','red','gold'];eggAdd(pick(c),0);if(top_(S)>40){eggAdd(pick(c),0);eggAdd(pick(c),0)}ev('guard',{})}}
function eggAdd(c,r){const w=S.gu.w,k=c+(r?'R':'');w[k]=(w[k]||0)+1}
const eggDay=()=>['blue','red','gold'][Math.floor((Date.now()+324e5)/864e5)%3];
function eggMake(){let n=0;while((S.egg||0)>=ES){S.egg-=ES;eggAdd(eggDay(),0);n++}return n}
function eggIn(k,now){const L=S.gu;if(!(L.w[k]>0)||L.e.length>=gsl())return false;L.w[k]--;const r=k.endsWith('R')?1:0;L.e.push({c:r?k.slice(0,-1):k,r,t:now+(L.f?0:EH_[r]*36e5/RATE),l:L.f?0:EH_[r]*36e5/RATE});L.f=0;return true}
function eggOpen(i,now){const L=S.gu,e=L.e[i];if(!e||now<e.t)return null;L.e.splice(i,1);const T=GK.filter(k=>GU[k].e===e.c),miss=T.filter(k=>!L.h[k]),k=miss.length===1&&Math.random()<.5?miss[0]:pick(T),nw=!L.h[k],n=e.r?2:1;if(nw)L.h[k]={s:1,l:1,x:0,c:n-1};else L.h[k].c+=n;did('hat',1);re();return{k,nw,n,c:e.c}}
const eggRdy=now=>(S.egg>=ES&&eggMake(),S.gu)&&gsl()?S.gu.e.filter(e=>now>=e.t).length+(S.gu.e.length<gsl()&&GK.length&&Object.values(S.gu.w).some(n=>n>0)?1:0):0;
function gUp(k){const q=S.gu.h[k],u=q&&GUP[q.s];if(!u||q.l<u.l||q.c<u.c)return false;q.c-=u.c;q.s++;did('gup',1);re();return true}
const gSet=(m,k)=>{S.gu.u[m]=k;re()};
function gXp(n){n*=RATE;const q=G.gk&&S.gu.h[G.gk];if(!q||q.l>=GCAP[q.s])return;q.x+=n;let u=0;while(q.l<GCAP[q.s]&&q.x>=gneed(q.l)){q.x-=gneed(q.l);q.l++;u++}if(u){re();ev('glv',{g:G.gk,l:q.l})}}
const GHOST={ghost:1,egg:1,wisp:1,shade:1,boss6:1};
const gO=(k,o)=>Object.assign({sk:'g_'+k,kb:20},o);
function guard(dt){const p=G.p,k=gcur(S);if(k!==G.gk){G.gk=k;G.g=k?{x:p.x-60,y:0,st:'run',t:0,cd:Math.min(4,GU[k].cd*.4),at:1.2}:null}const g=G.g;if(!g||p.hp<=0)return;const L=live(),s3=S.gu.h[k].s>=3;g.t+=dt;g.cd-=dt;g.at-=dt;if(G.sh>0&&(G.sht-=dt)<=0)shEnd();
 if(g.st==='dash'){g.x+=430*dt;for(const e of L)if(!g.hs.includes(e)&&Math.abs(e.x-g.x)<26){g.hs.push(e);hurt(e,g.m*(GHOST[e.k]?2:1)*(e.b.boss?1.5:1)*(s3?1.35:1),gO(k,{kb:90,dir:1}))}if(g.t>.8||g.x>p.x+290){g.st='run';g.t=0}return}
 if(g.st==='leap'){const q=Math.min(1,g.t/.42);g.x=g.x0+(g.x1-g.x0)*q;g.y=Math.sin(q*Math.PI)*46;if(q>=1){g.y=0;g.st='run';g.t=0;const e=g.e&&g.e.st!=='die'?g.e:L[0];if(e){const r=cl(e.hp/e.mhp,0,1);ev('gfx',{g:k,x:e.x,z:e.z});hurt(e,g.m*(1.7-r)*(e.b.boss?1.25:1),gO(k,{kb:60,hv:1,cr:r<.4?1:0}));area(e.x,38,g.m*.4,gO(k));if(e.st==='die'&&s3&&!g.re){g.re=1;g.cd=.15}else g.re=0}}return}
 if(g.st==='skill'){if(!g.dn&&g.t>=.42){g.dn=1;gHit(k,s3,L)}if(g.t>=.85){g.st='run';g.t=0}return}
 if(g.st==='atk'){if(!g.dn&&g.t>=.25){g.dn=1;area(g.x+58,46,gm()*(k==='haetae'||k==='cheongryong'?.5:.16),gO(k,{kb:30,dir:1}))}if(g.t>=.5){g.st='run';g.t=0}return}
 const tx=p.x-((CO[S.co.w]||{}).g>4?64:40),d=tx-g.x;g.x+=cl(d*7,-520,520)*dt;if(Math.abs(d)>400)g.x=tx;g.mv=Math.abs(d)>5||p.st==='run'||p.st==='dash';
 if(!L.length)return;const e=L.reduce((a,b)=>Math.abs(b.x-p.x)<Math.abs(a.x-p.x)?b:a),D=e.x-p.x,hp=p.hp/p.mhp,go=st=>{g.st=st;g.t=0;g.dn=0;g.m=gm();g.cd=GU[k].cd;ev('gsk',{g:k,x:g.x})};
 if(g.cd<=0&&D<185){
  if(k==='sapsal'){go('dash');g.hs=[];if(!G.boss&&!G.dg&&hp>.5&&G.wv<G.wn){spawn();G.wt=.6}}
  else if(k==='baekho'){const T=L.filter(e=>e.x-p.x<200).sort((a,b)=>b.mhp-a.mhp||a.hp-b.hp)[0];if(T){go('leap');g.e=T;g.x0=g.x;g.x1=T.x-14}}
  else if(k==='cheongryong'){if(hp<.75||G.boss)go('skill');else g.cd=.01}
  else if(k==='haetae'){if(hp<.92||G.boss)go('skill');else g.cd=.01}
  else go('skill')}
 if(g.st==='run'&&g.at<=0&&e.x-g.x<100&&e.x>g.x-20){g.st='atk';g.t=0;g.dn=0;g.at=2.1}}
function gHit(k,s3,L){const p=G.p,g=G.g,m=g.m;
 if(k==='samjok'){let b=null,n=-1;for(const e of L){if(Math.abs(e.x-p.x)>230)continue;const q=L.filter(o=>Math.abs(o.x-e.x)<70).length+(e.b.boss?3:0);if(q>n){n=q;b=e}}if(!b)return;const x=b.x,bo=(q,w)=>{ev('gfx',{g:k,x,w});for(const e of near(x,74)){hurt(e,q,gO(k,{kb:70}));if(e.st!=='die'&&(e.b.boss||e.b.big))put_(e,'fr',4)}};bo(m,0);if(s3)G.later.push({t:.7,f:()=>bo(m*.5,1)})}
 else if(k==='haetae'){G.sh=G.shm=p.mhp*(.22+.08*S.gu.h[k].s);G.sht=6;G.sha=0;ev('gfx',{g:k,x:p.x});area(p.x+20,60,m,gO(k,{kb:160,dir:1}))}
 else if(k==='dukkeobi'){const n=area(p.x+80,95,m,gO(k,{kb:40,dir:1}));let c=0,j=0;if(!G.dg){c=CN(S.f)*(4+n)*G.st.gold;S.coin+=c;G.rs+=c}if(s3&&Math.random()<.15){newDay();if((S.buy.gj||0)<30){S.buy.gj=(S.buy.gj||0)+2;S.jade+=2*RATE;j=2*RATE}}ev('gfx',{g:k,x:p.x+40,c,j})}
 else if(k==='cheongryong'){const h=p.mhp*(.14+.06*S.gu.h[k].s);p.hp=Math.min(p.mhp,p.hp+h);ev('gfx',{g:k,x:p.x,h});area(p.x+80,95,m,gO(k,{kb:60,dir:1}))}}
function shEnd(){const a=G.sha||0;G.sh=0;if(G.gk==='haetae'&&gst(S,'haetae')>=3&&a>0){ev('gfx',{g:'haetae',x:G.p.x,w:1});area(G.p.x+20,100,G.g.m*(.6+Math.min(2,a/G.p.mhp*4)),gO('haetae',{kb:140}))}}
// 칼 고유 능력이 하는 일
const WO=(k,o)=>Object.assign({sk:'w_'+k,kb:10},o);
function pop_(e){const x=e.x,z=e.z,m=G.w.m;e.s.bl=0;ev('wfx',{w:'blood',x,z});G.later.push({t:.07,f:()=>{for(const o of near(x,48)){if(o!==e||e.b.boss){hurt(o,1.5*m*(e.b.boss?2.2:1),WO('blood'));if(o.st!=='die')put_(o,'bl',3)}}}})}
function soulUp(){const p=G.p;if(++p.ws<30||p.wt>G.t)return;p.ws=0;p.wt=G.t+.8;ev('wfx',{w:'soul',x:p.x,z:p.z});const m=G.w.m;for(let i=0;i<6;i++)G.later.push({t:.05+i*.07,f:()=>G.pr.push({k:'soul',sk:'w_soul',x:p.x+8,z:p.z,h:18+(i*13)%40,v:300+i*14,l:.9,m:1.9*m,hs:[],r:9,pc:2})})}
function swing(n,c){const w=G.w,p=G.p;if(!w||!w.k||!n)return;const m=w.m;p.wc++;
 if(w.k==='bolt'&&p.wc%3===0){const A=live().filter(e=>Math.abs(e.x-p.x)<210).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x)).slice(0,4);for(let i=0;i<4&&A.length;i++){const e=A[i%A.length];if(i>=A.length*2)break;G.later.push({t:.04+i*.06,f:()=>{if(e.st==='die')return;ev('bolt',{x:e.x,z:e.z});hurt(e,1.5*m,WO('bolt'))}})}}
 else if(w.k==='blood')for(const e of near(p.x+22,40)){put_(e,'bl',2);if(e.s.bl>=10)pop_(e)}
 else if(w.k==='ice'){if(p.wc%4===0){ev('fx2',{n:'ice',x:p.x+48,s:.85,l:.6});for(const e of near(p.x+45,55)){hurt(e,1.2*m,WO('ice',{kb:0}));if(e.st!=='die')give(e,'ic',1)}}else if(p.wc%4===1){let q=0;for(const e of near(p.x+45,80))if(e.s.ic&&q++<5){e.s.ic=0;ev('wfx',{w:'ice',x:e.x,z:e.z});area(e.x,18,(e.b.boss?3.6:2.8)*m,WO('ice',{hv:1,kb:50}))}}}
 else if(w.k==='fire'){let q=0;for(const e of near(p.x+22,40)){put_(e,'fr',2);if(e.s.fr>=5&&q++<2){e.s.fr=0;ev('fx2',{n:'fire',x:e.x,s:.8,l:.45});area(e.x,34,(e.b.boss?5:3)*m,WO('fire',{hv:1}))}}}
 else if(w.k==='moon'&&p.wc%8===0){ev('fx2',{n:'moon',x:p.x+66,s:1.45,l:.5});ev('shake',{q:6});G.later.push({t:.1,f:()=>{for(const e of near(p.x+66,95))hurt(e,6*m*(e.b.boss?2:1),WO('moon',{hv:1,kb:110}))}})}
 else if(w.k==='wind'){p.wv=Math.min(10,p.wv+1);p.wt=G.t+2.5;if(p.wv>=10){ev('sw',{});G.pr.push({k:'wave',sk:'w_wind',x:p.x+14,z:p.z,h:20+(p.wc%3)*8,v:340,l:.6,m:1.2*m,hs:[],r:14})}}}
const was=()=>{const w=G.w,p=G.p;if(!w||w.k!=='wind')return 1;if(p.wt<G.t)p.wv=0;return 1+Math.min(1.1,.045*p.wv*w.m)};
const HN={spin:7,fan:5,flurry:6,storm:14,thunder:6,fire:3,ice:2,poison:14,quake:3,lotus:5,dragon:8,swordrain:7,stars:4};
function echo(k){const w=G.w,p=G.p;if(!w||w.k!=='shadow'||k==='heal'||k==='clone')return;const m=sm(k)*(HN[k]||1)*.28*w.m;G.later.push({t:.6,f:()=>{ev('wfx',{w:'shadow',x:p.x+44,z:p.z});area(p.x+48,72,m,WO('shadow',{hv:1,kb:30}))}})}
let AB={};
// 자동 검보. 직접 짠 것은 S.book에 그대로 두고 건드리지 않는다
function autoBook(w){const b=w==='boss'?(G&&G.boss?G.bi:nextBoss(S)):0,k=slots()+'/'+b+'/'+wpk(w==='boss'?bsw(S):hsw(S))+(G&&G.dg&&G.dg.r?G.dg.r.g+csw(S):'')+'/'+Object.values(S.sk.lv).reduce((a,b)=>a+b*7+1,0);if(!AB[w]||AB[w].k!==k)AB[w]={k,v:rec(S,w,b)};return AB[w].v}
const book=()=>{const m=mode(),p=pset(S,m);if(p){const b=p.b.filter(k=>SK[k]&&S.sk.lv[k]).slice(0,slots());if(b.length)return b}return autoBook(G.boss?'boss':'hunt')};
const PRN=['프리셋 1','프리셋 2','프리셋 3','프리셋 4','프리셋 5'],prNew=()=>PRN.map(n=>({n,s:-1,b:[]}));
function autoFor(m){if(m==='sn'){RX=snR();const q={s:snPick(),b:rec(S,'hunt')};RX=null;return q}return{s:m==='boss'?(S.sb>=0?S.sb:S.eq.sword):S.eq.sword,b:rec(S,m,m==='boss'?nextBoss(S):0)}}
function prAuto(i,m){const q=autoFor(m),p=S.pr[i];p.s=q.s;p.b=q.b.slice();re()}
function prTog(i,k){const b=S.pr[i].b,j=b.indexOf(k);if(j>=0){b.splice(j,1);return 1}if(!S.sk.lv[k])return 0;if(b.length>=slots())return -1;b.push(k);return 1}
function prMove(i,j,d){const b=S.pr[i].b,t=j+d;if(t<0||t>=b.length)return;[b[j],b[t]]=[b[t],b[j]]}
function prSword(i,s){S.pr[i].s=s;re()}
function prName(i,n){S.pr[i].n=String(n).replace(/[^가-힣A-Za-z0-9 ]/g,'').slice(0,8)||PRN[i]}
function prUse(m,i){S.use[m]=i;if(i>=0&&!S.pr[i].b.length)prAuto(i,m);re()}

const bm=k=>BW[k].m*(1+.16*((S.sk.lv[k]||1)-1));
const bs_=k=>BW[k].m*[3,10,1.6,1.8,1.5,1.6,2,1.7][Object.keys(BW).indexOf(k)]/BW[k].cd*(1+.16*(S.sk.lv[k]-1))*(1+SG[k]*.5);
// 활은 네 칸. 자동이면 가장 센 것 넷
function bowBook(){const own=Object.keys(BW).filter(k=>S.sk.lv[k]);return own.sort((a,b)=>bs_(b)-bs_(a)).slice(0,4)}
function bowPut(k){const b=bowBook().slice();const i=b.indexOf(k);if(i>=0){if(b.length>1)b.splice(i,1)}else{if(b.length>=4)b.shift();b.push(k)}S.bk=b}
function shoot(D){const p=G.p;if(G.bg>0||D<70||D>225)return false;const k=bowBook().filter(k=>G.bc[k]<=0).sort((a,b)=>G.bc[a]-G.bc[b])[0];if(!k)return false;G.bc[k]=BW[k].cd;G.bg=1.6;act('bow',.5,'bow');ev('bow',{s:k});const m=bm(k),f=p.f,sh=o=>{G.pr.push(Object.assign({k:'arrow',sk:k,x:p.x+30*f,z:p.z,h:45,v:430*f,vh:-70,th:26,l:.7,m,hs:[],r:7},o));ev('loose',{})};
 if(k==='multi')for(let i=0;i<3;i++)G.later.push({t:.24+i*.08,f:()=>sh({pc:1,i:0,h:45+(i-1)*5})});
 else if(k==='pierce')G.later.push({t:.28,f:()=>sh({i:4,v:560*f,hv:1})});
 else if(k==='blast')G.later.push({t:.28,f:()=>sh({i:5,pc:1,bx:1})});
 else if(k==='firearrow'||k==='icearrow')G.later.push({t:.28,f:()=>sh({i:0,pc:1,bn:k})});
 else if(k==='phoenix')G.later.push({t:.28,f:()=>{ev('loose',{});G.pr.push({k:'bird',n:k,sk:k,x:p.x+30,z:p.z,h:34,v:340,l:.95,m,hs:[],r:24,sz:1})}});
 else if(k==='meteor'){G.later.push({t:.28,f:()=>ev('loose',{})});at(.55,()=>{const A=live().filter(e=>Math.abs(e.x-p.x)<250);if(!A.length)return;const x=mid(A);fx2(k,x,{s:1.5,l:.8});at(.26,()=>{ev('shake',{q:9});area(x,75,m,{sk:k,kb:120,hv:1})})})}
 else{G.later.push({t:.26,f:()=>ev('loose',{})});for(let i=0;i<10;i++)G.later.push({t:.42+i*.07,f:()=>{const A=live().filter(e=>Math.abs(e.x-p.x)<240);if(!A.length)return;const x=pick(A).x+R(-12,12);ev('drop',{x});G.later.push({t:.16,f:()=>area(x,14,m,{sk:'rain',kb:6})})}})}return true}
function near(x,r,z){return live().filter(e=>Math.abs(e.x-x)<r+e.b.w)}
function area(x,r,m,o){const L=near(x,r);for(const e of L)hurt(e,m,o);return L.length}
const cdOf=k=>SK[k].c*4.6/(1+.35*(G.st.as-1));
const sm=k=>(root.SM||SM_)*SK[k].m*(1+.16*((S.sk.lv[k]||1)-1));
function anim(n,d){const p=G.p;p.an=n;p.at=0;p.ad=d}
function act(st,d,an){const p=G.p;p.st=st;p.b=d;p.bd=d;p.hd=0;p.hs=[];if(an)anim(an,d)}
function cast(k){const p=G.p,L=live().filter(e=>Math.abs(e.x-p.x)<230);if(!L.length)return false;const nr=L.reduce((a,e)=>Math.abs(e.x-p.x)<Math.abs(a.x-p.x)?e:a),d=Math.abs(nr.x-p.x)-nr.b.w,ck=p.pv+'>'+k,cb=CB[ck]?ck:'',rg={draw:46,spin:36,flurry:36,parry:60,rush:130,leap:150,tiger:85,lotus:55,moon:100,fire:110,ice:125,quake:115,dragon:120,hand:120,swordrain:120,crane:140,phoenix:140,meteor:140,stars:140,poison:130}[k];
 if(rg&&d>rg)return false;const bf=k==='heal'?1:p.bf,m=sm(k)*bf*(CM[ck]||1);if(k!=='heal'){if(p.bf>1){p.vk=k;p.vs=[]}else p.vk=0;p.bf=1}
 if(k==='draw'){act('cut1',.42,'dash');p.at=.2;p.dm=m*(cb==='parry>draw'?2.5:1);p.cr=cb==='parry>draw';p.wide=cb==='rush>draw'}
 else if(k==='spin'){act('spin',1.1,'spin');p.dm=m;p.rr=cb?92:46}
 else if(k==='rush'){act('dash',.42,'dash');p.v=520;p.go=0;p.dm=m*(cb?2:1);p.big=1;ev('dash',{x:p.x,f:p.f,big:1})}
 else if(k==='fan'){act('cast',.5,'sword1');const f=p.f;for(let i=0;i<5;i++)G.later.push({t:.18+i*.08,f:()=>{for(const o of cb?[0,1]:[0]){const g=f;G.pr.push({k:'wave',x:p.x+12*g-o*22,z:p.z,h:14+(i%3)*9,v:330*g,l:.75,m,hs:[],r:16})}ev('sw',{})}})}
 else if(k==='flurry'){const n=cb?10:6;act('flurry',n*.1+.12,'flurry');p.dm=m;p.nh=n}
 else if(k==='heal'){act('cast',.5,'skill');G.later.push({t:.3,f:()=>{p.hp=Math.min(p.mhp,p.hp+p.mhp*(.14+.01*(S.sk.lv.heal-1)));p.bf=1.5;ev('heal',{})}})}
 else if(k==='parry'){act('parry',2.4,'parry');p.dm=m;p.ph=cb?.3:0}
 else if(k==='leap'){act('leap',.62,'sword3');const c=L.filter(e=>Math.abs(e.x-p.x)<160);p.v=cl((c.length?c.reduce((a,e)=>a+e.x,0)/c.length:nr.x)-p.x,-150,150)/.36;p.v=Math.min(p.v,(nr.x-p.x-6)/.36);p.dm=m*(cb?2:1);p.rr=cb?120:78}
 else if(k==='storm'){act('cast',.42,'skill');G.later.push({t:.3,f:()=>G.zn.push({k:'storm',x:p.x+30*p.f,z:9,v:45*p.f,l:3.4,t:0,n:0,m})})}
 else if(k==='thunder'){act('cast',.42,'skill');const n=cb==='spin>thunder'?16:8,mm=m*(cb==='storm>thunder'?1.7:1);for(let i=0;i<n;i++)G.later.push({t:.28+i*(n>8?.05:.09),f:()=>{const A=live().filter(e=>Math.abs(e.x-p.x)<230);if(!A.length)return;const e=pick(A);ev('bolt',{x:e.x,z:e.z});area(e.x,14,mm,{sk:'thunder',kb:20});if(e.s.ink){const o=live().filter(q=>q!==e&&Math.abs(q.x-e.x)<70)[0];if(o){ev('bolt',{x:o.x,z:o.z});hurt(o,mm*.7,{sk:'thunder',kb:10})}}}})}
 else if(k==='clone'){act('cast',.42,'skill');G.cl=[...G.cl.filter(c=>c.pm),{x:p.x-14*p.f,t:8,a:.3,f:p.f,at:0,m}]}
 else if(k==='flash'){act('cast',.6,'dash');ev('flash',{f:p.f});for(let q=0;q<(cb==='clone>flash'?2:1);q++)G.later.push({t:.34+q*.3,f:()=>{G.stop=.1;ev('flash2',{});for(const e of live())if(Math.abs(e.x-p.x)<270)hurt(e,m*(cb==='flurry>flash'&&e.hp/e.mhp<.35?3:1),{sk:'flash',kb:90,hv:1})}})}
 else novel(k,m,L,nr);
 p.pv=k;p.pt=G.t+p.bd;G.cdn[k]=cdOf(k);p.br=p.bd+.3;ev('cast',{s:k});echo(k);if(cb){const nw=!S.seen[cb];S.seen[cb]=1;ev('combo',{n:CB[cb][0],nw})}return true}
const mid=L=>Math.min(G.p.x+112,L.reduce((a,e)=>a+e.x,0)/L.length),at=(t,f)=>G.later.push({t,f}),fx2=(n,x,o)=>ev('fx2',Object.assign({n,x},o));
function novel(k,m,L,nr){const p=G.p,f=p.f,o={sk:k,dir:f};act('cast',.5,k==='tiger'||k==='moon'?'sword3':k==='lotus'?'sword2':'skill');
 if(k==='fire')for(let i=0;i<4;i++)at(.2+i*.12,()=>{const x=p.x+(34+i*34);fx2(k,x,{s:.55+i*.13,l:.5});area(x,28,m,Object.assign({kb:15},o))});
 else if(k==='ice')for(let i=0;i<3;i++)at(.22+i*.13,()=>{const x=p.x+(40+i*42);fx2(k,x,{s:.6+i*.18,l:.75});area(x,32,m,Object.assign({kb:0},o))});
 else if(k==='quake')for(let i=0;i<4;i++)at(.2+i*.11,()=>{const x=p.x+(34+i*38);fx2(k,x,{s:.5+i*.1,l:.5});ev('slam',{x});area(x,30,m,Object.assign({kb:30,hv:1},o))});
 else if(k==='poison')at(.28,()=>G.zn.push({k,x:mid(L),z:9,v:0,l:4,t:0,n:0,m}));
 else if(k==='tiger')at(.2,()=>{fx2(k,p.x+58,{s:1.05,l:.5});at(.12,()=>{ev('shake',{q:6});area(p.x+52,58,m,Object.assign({kb:120,hv:1},o))})});
 else if(k==='lotus'){act('flurry',.75,'flurry');p.dm=0;p.nh=0;fx2(k,p.x+4,{s:1.15,l:.85});for(let i=0;i<5;i++)at(.12+i*.13,()=>{p.hp=Math.min(p.mhp,p.hp+p.mhp*.02);ev('spin',{});area(p.x,80,m,Object.assign({kb:10},o))})}
 else if(k==='crane')at(.24,()=>G.pr.push({k:'bird',n:k,sk:k,x:p.x+10,z:p.z,h:34,v:300,l:1,m,hs:[],r:20,sz:.85}));
 else if(k==='phoenix')at(.24,()=>G.pr.push({k:'bird',n:k,sk:k,x:p.x+10,z:p.z,h:34,v:330,l:1,m,hs:[],r:26,sz:1}));
 else if(k==='meteor'){const x=mid(L);at(.12,()=>fx2(k,x,{s:1.5,l:.8}));at(.4,()=>{ev('shake',{q:9});area(x,78,m,Object.assign({kb:120,hv:1},o))})}
 else if(k==='dragon'){const x=mid(L);at(.2,()=>{fx2(k,x,{s:1.5,l:1.15});ev('shake',{q:7})});for(let i=0;i<8;i++)at(.35+i*.09,()=>{for(const e of near(x,110))if(!e.b.boss&&!e.still)e.x+=cl(x-e.x,-12,12);area(x,78,m,Object.assign({kb:0},o))})}
 else if(k==='swordrain'){const x=Math.min(p.x+100,nr.x+30);at(.12,()=>{fx2(k,x-34,{s:1.2,l:.8,up:1});fx2(k,x+44,{s:1.2,l:.95,up:1})});for(let i=0;i<14;i++)at(.3+i*.05,()=>{const q=x+R(-85,85);ev('drop2',{x:q});area(q,24,m,Object.assign({kb:6},o))})}
 else if(k==='hand'){const x=mid(L);at(.15,()=>{fx2(k,x,{s:1.45,l:1});for(const e of near(x,130))if(!e.b.boss&&!e.still){e.x+=(x-e.x)*.8;e.stun=Math.max(e.stun,1.5)}});at(.6,()=>{ev('shake',{q:9});area(x,80,m,Object.assign({kb:20,hv:1},o))})}
 else if(k==='moon')at(.24,()=>{fx2(k,p.x+70,{s:1.6,l:.6});at(.12,()=>{ev('shake',{q:10,w:1});area(p.x+70,100,m,Object.assign({kb:130,hv:1},o))})});
 else if(k==='stars'){fx2(k,p.x+70,{s:1.3,l:1.2,up:1});for(let i=0;i<7;i++)at(.3+i*.11,()=>{const A=live().filter(e=>Math.abs(e.x-p.x)<250);if(!A.length)return;const e=A.reduce((a,q)=>q.hp>a.hp?q:a);ev('star',{x:e.x,z:e.z});area(e.x,16,m,Object.assign({kb:20,hv:1},o))})}}
function step(dt){if(G.stop>0){G.stop-=dt;return}const p=G.p,s=G.st;G.t+=dt;S.time+=dt;if(!G.boss&&!G.dg&&(G.lt+=dt)>=60){G.lp=G.lh;G.lh={};G.lt=0}p.at+=dt;
 // 벌이를 재 둔다. 자리를 비운 동안의 보상 기준
 if((G.rt+=dt)>=20){const m=(a,b)=>a?a*.6+b/G.rt*.4:b/G.rt;S.rate=m(S.rate,G.rs);S.xr=m(S.xr,G.rx);if(!G.dg)S.kr=m(S.kr,S.kills-(G.k0==null?S.kills:G.k0));G.k0=S.kills;stale();G.rs=G.rx=G.rt=0}
 for(const l of G.later)if((l.t-=dt)<=0){l.x=1;if(p.hp>0)l.f()}G.later=G.later.filter(l=>!l.x);
 if(p.hp<=0){if((p.dt-=dt)<=0)lose();moveEn(dt);return}
 p.hp=Math.min(p.mhp,p.hp+p.mhp*.022*dt);p.dc-=dt;p.br-=dt;p.cu-=dt;G.bg-=dt;for(const k in G.bc)G.bc[k]-=dt;for(const k in G.cdn)G.cdn[k]-=dt;
 if(!G.dg&&G.boss&&G.wv&&!G.dn&&(G.tl-=dt)<=0){ev('timeout',{});return lose()}
 const L=live();if(G.dg){dgStep(dt,L);if(!G.dg)return}else if(!G.dn){if(G.wv<G.wn&&(L.length<=1)&&(G.wt-=dt)<=0){spawn();G.wt=.25}else if(G.wv>=G.wn&&!L.length&&!G.en.some(e=>e.st!=='die')){G.dn=G.boss?1.6:.35;clear()}}else if((G.dn-=dt)<=0)floor();
 let e=null,D=1e9;for(const q of L){const d=Math.abs(q.x-p.x)-q.b.w;if(d<D){D=d;e=q}}
 guard(dt);if(p.b>0){busy(dt)}else{const V=(60+s.as*14)*(G.gk==='sapsal'?1+1.5*GPV[gst(S,'sapsal')]:1);
  p.f=1;if(!e||D>240){if(p.dc<=0){act('dash',.27,'dash');p.v=430;p.dm=0;p.big=0;p.dc=1.5;p.go=1;ev('dash',{x:p.x,f:1})}else{p.st='run';p.x+=(V+40)*dt;if(p.an!=='run')anim('run',.62)}}
  else{let done=shoot(D);const bk=book();if(!done&&bk.length&&p.br<=0&&D<180){const Q=bk.filter(k=>!(G.cdn[k]>0));if(p.pv&&G.t-p.pt>3)p.pv=null;const a=p.pv&&Q.find(k=>CB[p.pv+'>'+k]);for(const k of a?[a,...Q.filter(x=>x!==a)]:Q)if(cast(k)){done=true;break}}
   if(done);else if(D<=30){const c=p.cb%3;p.cb++;act('atk'+c,[.44,.44,.66][c]/s.as/was(),'sword'+(c+1))}else if(p.dc<=0&&D<125){act('dash',.27,'dash');p.v=cl((D-8)/.2,60,560);p.dm=1.5;p.go=0;p.big=0;p.kl=S.kills;ev('dash',{x:p.x,f:p.f})}else{p.x+=V*1.25*p.f*dt;if(p.an!=='run')anim('run',.62)}}}
 if(G.w&&G.w.k==='shadow'&&!G.cl.some(c=>c.pm))G.cl.push({x:p.x-16,t:1e9,a:.3,f:1,at:0,m:.5*G.w.m,pm:1});
 for(const c of G.cl){c.t-=dt;c.a-=dt;c.at-=dt;const q=near(c.x,60)[0]||L[0],tx=q?q.x-24*Math.sign(q.x-c.x||1):p.x-18;c.x+=cl(tx-c.x,-260*dt,260*dt);if(q)c.f=Math.sign(q.x-c.x)||1;if(q&&c.a<=0&&Math.abs(q.x-c.x)<46){c.a=.42;c.at=.3;area(c.x+c.f*14,34,c.m,{sk:c.pm?'w_shadow':'clone',kb:20});ev('sw',{})}}G.cl=G.cl.filter(c=>c.t>0);
 for(const q of G.zn){q.t+=dt;q.x+=q.v*dt;if(q.k==='poison'){if((q.n-=dt)<=0){q.n=.25;area(q.x,72,q.m,{sk:'poison',kb:0})}continue}for(const e of near(q.x,95))if(!e.b.boss){const v=(e.b.big?25:80)*dt;e.x+=cl(q.x-e.x,-v,v)}if((q.n-=dt)<=0){q.n=.2;area(q.x,42,q.m,{sk:'storm',kb:0});const A=near(q.x,42);if(A.length>1)for(const a of['bl','po']){const M=Math.max(...A.map(e=>e.s[a]));if(M)for(const e of A)if(e.s[a]<M){e.s[a]=M;e.T[a]=ST[a].t}}}}G.zn=G.zn.filter(q=>q.t<q.l);
 for(const q of G.pr){q.l-=dt;const x0=q.px==null?q.x:q.px;q.x+=q.v*dt;q.px=q.x;if(q.vh){q.h+=q.vh*dt;if((q.vh<0&&q.h<=q.th)||(q.vh>0&&q.h>=q.th)){q.h=q.th;q.vh=0}}const lo=Math.min(x0,q.x),hi=Math.max(x0,q.x);if(q.foe){if(p.x>lo-6&&p.x<hi+6){q.l=0;bite(q.d);if(q.k==='curse'&&p.hp>0&&p.st!=='dash'&&p.st!=='pend'){if(!(p.cu>0))ev('curse',{});p.cu=3}}continue}for(const e of L)if(e.st!=='die'&&!q.hs.includes(e)&&e.x>lo-q.r-e.b.w&&e.x<hi+q.r+e.b.w){q.hs.push(e);hurt(e,q.m,{sk:q.sk||'fan',kb:q.sk?20:45,dir:Math.sign(q.v),hv:q.hv});if(q.bn){const ice=q.bn==='icearrow';fx2(q.bn,e.x,{s:ice?1:.9,l:.8});for(const o of near(e.x,ice?55:34))if(o!==e)hurt(o,q.m*.7,{sk:q.bn,kb:0})}if(q.bx){ev('boom',{x:e.x,z:10});for(const o of near(e.x,50))if(o!==e)hurt(o,q.m*.7,{sk:'blast',kb:90})}if(q.pc&&q.hs.length>=q.pc){q.l=0;break}}}G.pr=G.pr.filter(q=>q.l>0);moveEn(dt);wall()}
// 검객은 늘 떼의 앞에 선다. 작은 적은 밀리고, 우두머리 앞에서는 멈춘다
function wall(){const p=G.p;for(const e of G.en){if(e.st==='die')continue;const st=e.b.boss||e.still,g=st?e.b.w*.6+12:13+e.off*.7;if(e.x<p.x+g){if(st)p.x=e.x-g;else{e.x=p.x+g;if(e.kx<0)e.kx=0}}}}
function busy(dt){const p=G.p,s=G.st;p.b-=dt;const q=1-p.b/p.bd;
 if(p.st.startsWith('atk')){const c=+p.st[3];if(!p.hd&&q>.42){p.hd=1;p.x+=p.f*3;const r=c===2?44:34;const n=area(p.x+p.f*r*.62,r,[1,1.1,2][c],{kb:c===2?130:45,dir:p.f});ev('slash',{c,n});swing(n,c)}}
 else if(p.st==='dash'){if(q<.75){p.x+=p.v*dt;if(p.dm)for(const e of near(p.x,20))if(!p.hs.includes(e)){p.hs.push(e);hurt(e,p.dm,{sk:p.big?'rush':'',kb:30,dir:p.f,hv:p.big})}}if(p.b<=0&&!p.big&&!p.go)p.dc=S.kills>p.kl?.45:2.2}
 else if(p.st==='cut1'){if(!p.hd&&q>.3){p.hd=1;const r=p.wide?120:44;for(const e of near(p.x+p.f*r*.55,r*.62)){hurt(e,p.dm,{sk:'draw',kb:120,dir:p.f,cr:p.cr,hv:1});}ev('draw',{w:p.wide,cr:p.cr})}}
 else if(p.st==='flurry'){if(!p.nh){if(p.b<=0){p.b=0;p.st=''}return}const i=Math.min(p.nh,(p.bd-p.b)/.1|0);if(i>p.hd){p.hd=i;area(p.x+p.f*22,34,p.dm,{sk:'flurry',kb:8,dir:p.f});ev('slash',{c:i%2})}}
 else if(p.st==='parry'){if(p.b<=0){area(p.x+p.f*20,40,p.dm*.35,{kb:40,dir:p.f});ev('slash',{c:0})}}
 else if(p.st==='spin'){p.x+=p.f*42*dt;if((p.hd-=dt)<=0){p.hd=.14;area(p.x,p.rr,p.dm,{sk:'spin',kb:22});ev('spin',{w:p.rr>50})}}
 else if(p.st==='leap'){if(q<.58){p.x+=p.v*dt;p.y=Math.sin(Math.min(1,q/.58)*Math.PI)*46}else{p.y=0;if(!p.hd){p.hd=1;ev('boom',{x:p.x+p.f*10,z:10,slam:1,w:p.rr>70});area(p.x,p.rr,p.dm,{sk:'leap',kb:150,hv:1})}}}
 if(p.b<=0){p.b=0;p.y=0;p.st=''}}
function bite(d,e){const p=G.p;if(p.hp<=0||p.st==='dash'||p.st==='leap')return;if(p.st==='parry'){p.b=.3;p.st='pend';anim('sword2',.3);p.at=.12;G.stop=.09;if(p.ph)p.hp=Math.min(p.mhp,p.hp+p.mhp*p.ph);ev('parry',{x:p.x+p.f*16});if(e){if(e.b.boss){e.stun=e.hv?4:1.6;e.st='run';e.t=0;e.cd=1}else e.cd=1.5;area(p.x+p.f*24,46,p.dm,{sk:'parry',kb:170,dir:p.f,hv:1});if(e){put_(e,'gap');put_(e,'bl',4)}}p.br=.15;return}d*=R(.9,1.1);if(G.gk==='haetae')d*=1-GPV[gst(S,'haetae')];if(root.GODM)return;if(G.sh>0){const q=Math.min(G.sh,d);G.sh-=q;G.sha+=q;d-=q;ev('shd',{x:p.x});if(G.sh<=0)shEnd();if(d<=0)return}p.hp-=d;p.hf=.12;ev('hurt',{d,x:p.x});if(e&&e.k==='boss6'&&e.hv&&p.hp>d*0&&p.hp>0){act('bound',1.5,'hit');ev('bind',{x:p.x})}if(p.hp<=0&&G.gk==='cheongryong'&&gst(S,'cheongryong')>=3&&!G.rg){G.rg=1;p.hp=p.mhp*.4;ev('gfx',{g:'cheongryong',x:p.x,h:p.hp});ev('word',{x:p.x,t:'청룡이 되살렸다',g:1})}if(p.hp<=0&&rk(S)>=6&&!G.rv){G.rv=1;p.hp=p.mhp*.3;ev('word',{x:p.x,t:'버텼다',g:1})}if(p.hp<=0){p.hp=0;p.dt=1.5;p.b=0;p.y=0;anim('die',.8);S.dead++;ev('dead',{});G.cl=[];G.zn=[]}}
function moveEn(dt){const p=G.p;for(const e of G.en){e.t+=dt;e.n+=dt;e.hit-=dt;if(e.still)e.kx=0;e.x+=e.kx*dt;e.kx*=Math.pow(.002,dt);if(e.st==='die')continue;if(e.ms>0)e.ms-=dt;for(const a in e.T)if(e.s[a]&&(e.T[a]-=dt)<=0)e.s[a]=0;if((e.dt-=dt)<=0){e.dt=.5;const w=(e.s.bl*ST.bl.p+e.s.po*ST.po.p+e.s.fr*ST.fr.p)*.5*(e.b.boss?G.st.bs:1);if(w){wound(e,G.st.atk*w*(e.k==='boss3'&&!(e.stun>0)?.55:1));if(e.st==='die')continue}}if(e.ex>0&&(e.ex-=dt)<=0){e.tail=9;ev('word',{x:e.x,t:'꼬리가 다시 자랐다'})}if(e.still)continue;if(e.stun>0){e.stun-=dt;continue}const dx=p.x-e.x,D=Math.abs(dx)-e.b.w,b=e.b;if(e.st==='run'){e.f=Math.sign(dx)||-1;e.cd-=dt;const rg=b.rg*.55+e.off*(b.sh?1.2:.6);if(D>rg)e.x+=e.f*b.v*(e.vs||1)*(D>130?1.5:1)*(e.s.ink?.7:1)*dt;if(p.hp>0&&D<b.rg+14&&e.cd<=0){e.st='atk';e.t=0;e.hd=0;e.hv=(e.k==='boss3'||e.k==='boss6')&&++e.ac%3===0;if(e.hv){e.t=-.5;ev('heavy',{x:e.x,c:e.k==='boss6'})}}}else if(e.st==='atk'){if(!e.hd&&e.t>b.at*(e.k==='archer'?.667:.52)){e.hd=1;if(b.sh){G.pr.push({k:e.k==='wisp'?'fire':e.k==='egg'?'curse':'earrow',foe:1,x:e.x+e.f*(e.k==='archer'?30:24),px:e.x,z:e.z,h:e.k==='archer'?46:32,v:e.f*170,l:1.4,d:e.d})}else if(D<b.rg+18){bite(e.d*(e.hv?(e.k==='boss6'?1.6:root.B3||5):1)*(e.k==='boss5'?3-2*Math.max(0,e.hp)/e.mhp:1)*(1+(e.gr||0)),e);if(b.big)ev('slam',{x:e.x+e.f*b.rg*.8})}}if(e.t>b.at){e.st='run';e.t=0;e.cd=b.cd*R(.8,1.25)*(e.molt?.6:1)*(e.k==='boss5'?.4+.6*Math.max(0,e.hp)/e.mhp:1)}}}
 G.en=G.en.filter(e=>!(e.st==='die'&&e.t>(e.b.boss?1.5:.62))&&e.x>p.x-260)}
function clear(){const f=S.f,first=f>=S.best;let w=null;if(G.boss){lbSave(1);const q=S.bb[G.bi]=S.bb[G.bi]||{f:0,t:99};q.f=Math.max(q.f,f);q.t=Math.min(q.t,S.lb.t)}if(first){S.best=f+1;{const nw=f>=S.top;S.top=Math.max(S.top,f+1);G.jg=(G.boss?(nw?0:15):(nw?3:1))*RATE;S.jade+=G.jg;if(G.boss&&nw){w=payAll(bossW(f));if(f>GU0&&S.gu&&S.gu.g){const c=pick(['blue','red','gold']);const r=f>41?1:0;eggAdd(c,r);ev('egg',{c,r})}}}if(G.boss){S.whet+=(20+f*2)*RATE;S.pt+=3*RATE}if(S.lz&&f>=S.lz.f)S.lz=null;coGive();if(f===10&&!S.fs){S.fs=1;const i=firstS();if(i!=null){if(!S.mw)best();ev('fs',{i})}}}else if(G.boss){S.whet+=(4+(f/10|0))*RATE;G.jg=0;if(S.bossN<10){S.bossN++;G.jg=6*RATE;S.jade+=6*RATE}}if(Math.random()<.25)S.whet+=(1+(f/10|0))*RATE;G.fl=0;if(first)gInit();ev('clear',{f,boss:G.boss,first,j:G.boss?G.jg:0,w});if(!S.hold){S.f=f+1;did('up',1)}}
// 우두머리에게 진 까닭: 남은 체력으로 모자란 힘을 어림한다
function why(){const p=G.p,s=G.st,e=G.en.find(q=>q.b.boss),r=e?cl(e.k==='boss4'?(e.hp/e.mhp+(e.molt?0:.4))/1.4:e.hp/e.mhp,0,1):1,T=tlm(),t=Math.max(1,T-G.tl),kt=t/Math.max(.03,1-r),dead=p.hp<=0,A=s.atk*s.as*(1+s.cc*(s.cd-1))*8,H=s.hp*.8;let need,lack;if(dead){const k=Math.max(Math.sqrt(kt/t),kt/T)*1.3;need=(A+H)*k;lack=kt>T?'공격력과 체력':'체력'}else{need=A*Math.max(1.05,kt/T*1.25)+H;lack='공격력'}{const a=hsw(S),b=csw(S);if(a>=0)need*=(A*sval(S,a,0)/itm('sword',b,S.gear.sword[b].l,S.star.sword)+H)/(A+H)}return{T,f:S.f,b:G.bi,r,dead:dead?1:0,t:Math.round(t),need:Math.round(need),lack,far:r>.8||(dead&&t<25)?1:0}}
// 던전 네 곳. 이기면 다음 단계가 열리고, 처음 깨는 단계와 진 판은 횟수가 줄지 않는다
const DG={coin:{n:'엽전 창고',u:7,t:45,goal:250,z:0,d:'45초 안에 도깨비 250마리'},cloth:{n:'장산범 굴',u:10,t:60,goal:100,z:1,d:'60초 안에 장산범 100마리'},whet:{n:'숫돌 광산',u:12,t:30,goal:1,z:1,d:'30초 안에 돌장승 부수기'},pt:{n:'비급 서고',u:18,t:60,goal:15,z:2,d:'원귀 떼 열다섯 무리 막기'},egg:{n:'수호령의 숲',u:30,t:60,goal:6,z:1,d:'둥지를 지키는 덩치 여섯 무리 물리치기'},jade:{n:'우두머리 연전',u:25,t:75,goal:3,z:2,d:'우두머리 셋 연달아 이기기'}};
const DAY=[['coin','cloth','whet','pt','jade','egg'],['coin','egg'],['whet','cloth'],['pt'],['jade','cloth','egg'],['coin','whet'],['pt','jade','cloth']],DN=2;
const dbl=k=>DAY[new Date().getDay()].includes(k),dgf=n=>3+n*4,dleft=k=>{newDay();return Math.max(0,DN-(S.dgN[k]||0))};
const dgr=(k,n)=>Math.ceil((k==='coin'?CN(dgf(n))*(root.DC||3000)*G.st.gold:k==='whet'?10+4*n:k==='pt'?1+Math.ceil(n/2):k==='cloth'?6+2*n:k==='egg'?Math.min(30,8+n):Math.min(40,10+n))*(dbl(k)?2:1)*(k==='coin'?1:RATE));
function off(){G.en=[];G.pr=[];G.zn=[];G.later=[];G.cl=[];const p=G.p;p.b=0;p.y=0;p.st='';p.pv=null;G.cdn={};p.hp=p.mhp;G.sh=0;G.rg=0;if(G.g){G.g.st='run';G.g.y=0;G.g.x=p.x-40}}
function dgIn(k){if(top_(S)<DG[k].u||G.dg)return false;off();const n=dgFrom(k);G.dg={k,n0:n,up:0,got:{}};dgSet(n);return true}
function dgSet(n){const d=G.dg,q=DG[d.k];Object.assign(d,{n,f:dgf(n),t:q.t,T:q.t,goal:q.goal,c:0,w:0,dn:0,win:0});G.zone=q.z;G.boss=d.k==='whet'||d.k==='jade';G.bi=1;re()}
// 도전의 굴: 보름마다 규칙이 바뀐다. g 두 배, b 절반
const SR=[{n:'불꽃 시즌',g:'fire',b:'ice',m:'hard',d:'적 체력 증가, 공격력 감소'},{n:'서리 시즌',g:'ice',b:'fire',m:'fast',d:'적 이동 속도 증가, 체력 감소'},{n:'원혼 시즌',g:'soul',b:'moon',m:'swarm',d:'적 수 증가, 체력과 공격력 감소'},{n:'바람 시즌',g:'wind',b:'bolt',m:'fast',d:'적 이동 속도 증가, 체력 감소'},{n:'번개 시즌',g:'bolt',b:'shadow',m:'swarm',d:'적 수 증가, 체력과 공격력 감소'},{n:'달빛 시즌',g:'moon',b:'wind',m:'hard',d:'적 체력 증가, 공격력 감소'}],SNU=30,SNT=3,SNC=15;
const snId=t=>{const d=t?new Date(t):new Date();return d.getFullYear()*24+d.getMonth()*2+(d.getDate()>15?1:0)},snR=()=>SR[snId()%6],snLeft=()=>{const d=new Date(),e=d.getDate()>15?new Date(d.getFullYear(),d.getMonth()+1,1):new Date(d.getFullYear(),d.getMonth(),16);return Math.ceil((e-d)/864e5)};
function snNew(){newDay();const i=snId();if(S.sn.id!==i){S.sn={id:i,b:0,l:S.sn.b||0};return true}return false}
const snW=n=>{const w={jade:12+n};if(n%2===0)w.cloth=4+(n/5|0);if(n%10===0)w.tk=10;return rx(w)},snCo=()=>CO.findIndex(c=>c.s===snId()%6);
const snPick=()=>{const q=snR();let b=S.eq.sword,v=0;S.gear.sword.forEach((g,i)=>{if(!g.h)return;const k=wpk(i),x=itm('sword',i,g.l,S.star.sword)*(k?1+WP[k].c[0]*wpm(S,i)*(k===q.g?2:k===q.b?.5:1):1);if(x>v){v=x;b=i}});return b};
const snFrom=()=>Math.max(1,S.sn.b-2);
// 단계마다 권장 전투력. 두 배(우두머리는 세 배)를 넘으면 싸우지 않고 지나간다
const snNd=n=>Math.round(HP(20+2*n)*(n%5===0?NB_[(n/5-1)%nb()]:NM_)*(snR().m==='hard'?1.3:snR().m==='fast'?.8:1));
function snSkip(){if(root.NSK)return 0;const P=power(S),c=snCo();let n=S.sn.b;while(P>=snNd(n+1)*((n+1)%5===0?3:2)&&!(n+1===SNC&&S.co.h[c]==null))n++;return n}
function snIn(){snNew();if(top_(S)<SNU||S.snN>=SNT||G.dg)return false;S.snN++;off();const sk=snSkip(),got={},b0=S.sn.b;for(let i=b0+1;i<=sk;i++){const w=snW(i);for(const k in w){pay(k,w[k]);got[k]=(got[k]||0)+w[k]}}S.sn.b=Math.max(b0,sk);const n=sk>b0?sk+1:snFrom();G.dg={k:'sn',n0:n,sk:sk>b0?sk-b0:0,up:0,got,sw:snPick(),r:snR()};snSet(n);return true}
function snSet(n){const d=G.dg,bs=n%5===0;Object.assign(d,{n,f:20+2*n,t:bs?45:30,T:bs?45:30,goal:1,c:0,w:0,dn:0,win:0,bs});G.zone=(n/5|0)%3;G.boss=bs;G.bi=(n/5-1)%nb()+1;if(!bs)G.bi=1;re()}
function snStep(d,L){if(!d.w){d.w=1;const m=d.r.m,hp=m==='hard'?1.3:m==='fast'?.7:.6,dm=m==='hard'?.7:m==='fast'?.9:.6;if(d.bs)pack(['boss'+G.bi],1,BK_[G.bi-1]*2*.5*hp,.8*dm);else pack([['imp','gob','archer','shade'],['crow','whitebeast','wisp','imp'],['ghost','soldier','egg','wisp']][G.zone],m==='swarm'?14:8,1.5*hp,dm);if(m==='fast')for(const e of G.en)e.vs=1.6;d.m=G.en.length}else if(!L.length)return 1;return 0}
function pack(ks,n,hp,dm){for(let i=0;i<n;i++){add(pick(ks),G.p.x+R(165,215)+i*9,R(0,17));const e=G.en[G.en.length-1];e.hp=e.mhp*=hp;e.d*=dm||1}}
function dgStep(dt,L){const d=G.dg;if(d.dn>0){if((d.dn-=dt)<=0){if(!d.win)return dgEnd('time');const n=d.n+1;G.en=G.en.filter(e=>e.st==='die');if(d.k==='sn'){snSet(n);G.p.hp=Math.min(G.p.mhp,G.p.hp+G.p.mhp*.35)}else{dgSet(n);G.p.hp=G.p.mhp}ev('dgup',{n})}return}d.t-=dt;let win=0;
 if(d.k==='sn')win=snStep(d,L);else if(d.k==='cloth'){if(d.c>=d.goal)win=1;else if(L.length<6)pack(['whitebeast'],7,.55,.35)}else
 if(d.k==='coin'){if(d.c>=d.goal)win=1;else if(L.length<6)pack(['imp','gob','imp','archer'],7,.6,.4)}
 else if(d.k==='whet'){if(!d.w){d.w=1;pack(['ogre'],1,root.DW||11,0);const e=G.en[0];e.still=1}else if(d.c)win=1}
 else if(d.k==='pt'){if(!L.length){if(d.w>=15)win=1;else{d.w++;pack(['ghost','ghost','wisp'],7,1.3,1.3)}}}
 else if(d.k==='egg'){if(!L.length){if(d.w>=6)win=1;else{d.w++;pack(['ogre','whitebeast','ogre'],3,.55,.7)}}}
 else if(!L.length){if(d.w>=3)win=1;else{d.w++;G.bi=d.w+(d.n%2||nb()<6?0:3);pack(['boss'+G.bi],1,.7,.8)}}
 if(win||d.t<=0){d.win=win;d.dn=win?.9:1.1;if(!win)d.pf=dgProg();if(win){d.up++;const g=w=>{for(const k in w){pay(k,w[k]);d.got[k]=(d.got[k]||0)+w[k]}};if(d.k==='sn'){if(d.n>S.sn.b){for(let i=S.sn.b+1;i<=d.n;i++)g(snW(i));S.sn.b=d.n;const c=snCo();if(d.n>=SNC&&S.co.h[c]==null){S.co.h[c]=0;d.co=c;re()}}}else{for(let i=S.dlv[d.k]+1;i<=d.n;i++)g({[d.k]:dgr(d.k,i)});S.dlv[d.k]=Math.max(S.dlv[d.k],d.n);delete S.dpr[d.k];delete S.dfp[d.k];if(S.dlo[d.k]&&d.n>=S.dlo[d.k]+2)delete S.dlo[d.k]}did('dg',1)}for(const e of G.en)if(e.st!=='die'&&win){e.st='die';e.t=0}ev('dgdone',{win,n:d.n})}}
function pay(k,q){S[k]=(S[k]||0)+q}
const bossW=f=>{const m=f%50?1:3;return rx({jade:(100+Math.min(f,400))*m,tk:10*m,pt:5*m})};
function payAll(w){for(const k in w)pay(k,w[k]);return w}
// 연속 도전: 깨면 다음 단계로 이어서 오르고, 지면 거기서 끝난다
const dgFit=()=>Math.floor((S.best*.8-3)/4),dgFrom=k=>Math.max(S.dlv[k]+1,Math.min(S.dlo[k]||1e9,dgFit()-2));
function dgProg(){const d=G.dg,L=live();if(d.k==='coin'||d.k==='cloth')return Math.min(1,d.c/d.goal);const e=L[0],h=e?1-Math.max(0,e.hp)/e.mhp:0;if(d.k==='whet')return h;if(d.k==='pt')return Math.max(0,d.w-1)/15;if(d.k==='jade')return Math.max(0,d.w-1+h)/3;return L.length?1-L.reduce((a,e)=>a+Math.max(0,e.hp)/e.mhp,0)/(d.m||L.length):0}
function dgEnd(o){const d=G.dg;if(!d)return;let part=0;const p=d.pf!=null?d.pf:dgProg(),fail=o!=='out'&&!d.win;if(fail&&d.k!=='sn'){if(!d.up&&d.n>S.dlv[d.k]+1)S.dlo[d.k]=Math.max(S.dlv[d.k]+1,(d.n+S.dlv[d.k])>>1);else S.dfp[d.k]=power(S);const q=S.dpr[d.k]&&S.dpr[d.k].n===d.n?S.dpr[d.k].q:0,v=Math.floor(dgr(d.k,d.n)*p*.5);if(v>q){part=v-q;pay(d.k,part);S.dpr[d.k]={n:d.n,q:v}}}G.dg=null;off();if(fail&&!d.up&&S.gq&&S.gq.k==='dg'){S.gq.i--;guide()}floor(1);ev('dgres',{d:d.k,a:d.n0,n:d.n,up:d.up,sk:d.sk||0,got:d.got,part,p,dead:o==='dead'?1:0,out:o==='out'?1:0,co:d.co})}
const dgOut=()=>dgEnd('out');
function sweep(k){const n=S.dlv[k];if(!n||!dleft(k))return 0;const q=dgr(k,n);pay(k,q);S.dgN[k]=(S.dgN[k]||0)+1;did('dg',1);return q}
function sweepAll(){const w={};for(const k in DG)while(S.dlv[k]&&dleft(k)){const q=sweep(k);if(!q)break;w[k]=(w[k]||0)+q}return Object.keys(w).length?w:null}
// 할 일: 길잡이 하나, 매일 임무 일곱, 끝없는 업적
function did(k,n){S.ct[k]=(S.ct[k]||0)+n;S.dc[k]=(S.dc[k]||0)+n}
const nsw=()=>S.gear.sword.filter(g=>g.h).length;
const GV={atk:['공격력 #단계',()=>S.tr.atk],hp:['체력 #단계',()=>S.tr.hp],as:['공격 속도 #단계',()=>S.tr.as],floor:['#층 밟기',()=>top_(S)],sword:['칼 #자루 모으기',nsw],lvl:['레벨 #',()=>lvtop(S)],rn:['환생 #번',()=>S.rn]};
for(const k in TR)GV['t_'+k]=[TR[k].n+' #단계',()=>S.tr[k]];GV.up=['#개 층 돌파',()=>S.ct.up||0];
for(const[k,n]of[['kill','도깨비 #마리 처치'],['boss','우두머리 #회 처치'],['box','장비 #개 뽑기'],['train','수련 #회'],['hone','장비 강화 #회'],['merge','장비 합성 #회'],['dg','던전 #회 돌파'],['learn','초식 강화 #회'],['sdraw','비급 #개 뽑기'],['ar','갑옷 #개 뽑기'],['ch','노리개 #개 뽑기'],['rw','쌓인 보상 받기'],['hat','알 #개 부화'],['gup','수호령 #번 성장']])GV[k]=[n,()=>k==='box'?S.box:S.ct[k]||0];
// 의뢰: 처음 40개는 짜 둔 순서, 그 뒤로는 처치 > 능력치 > 던전 > 층 돌파가 끝없이 돈다. 지금 못 하는 것은 건너뛴다
const G0=[['kill',10],['t_atk',3],['up',1],['t_hp',3],['kill',20],['t_atk',3],['up',1],['box',3],['kill',25],['t_gold',2],['up',2],['dg',1],['t_atk',5],['kill',30],['sdraw',1],['ar',1],['up',1],['t_hp',5],['hone',1],['kill',40],['t_atk',5],['up',2],['ch',1],['merge',1],['t_as',2],['kill',50],['dg',1],['up',1],['boss',1],['t_atk',5],['box',15],['kill',60],['t_cc',2],['sdraw',3],['up',2],['ar',10],['kill',80],['hone',2],['up',2],['ch',10],['t_atk',8],['dg',1]],
GC=['kill','t_atk','dg','up','kill','t_hp','box','up','kill','ar','sdraw','boss','kill','t_atk','merge','up','kill','t_cd','hone','up','kill','ch','dg','box','kill','t_cc','sdraw','up','kill','t_as','merge','up'];
function canDo(k,w){let n=w||0;
 if(k==='kill')return n||Math.min(top_(S)<=5?15:top_(S)<=10?30:1e9,Math.max(15,Math.round((S.kr||1)*20/5)*5));
 if(k==='up')return S.hold||G.dg?0:n||(S.best-S.f>5?5:3);
 if(k==='boss'){const d=(10-S.f%10)%10;return S.hold||d>3?0:1}
 if(k==='hat')return op('guard')&&S.gu&&eggRdy(Date.now())&&(S.gu.f||S.gu.e.some(e=>Date.now()>=e.t))?1:0;if(k==='gup')return op('guard')&&S.gu&&S.gu.h&&GK.some(q=>{const h=S.gu.h[q],u=h&&GUP[h.s];return u&&h.l>=u.l&&h.c>=u.c})?1:0;
 if(k==='rw'){const t=todo();return t.d+t.a>=(n?1:4)?1:0}
 if(k==='ar'||k==='ch'){if(!op('box'))return 0;const m=(S.tk||0)+Math.floor(S.jade/90)*10+(S.jade%90>=10?1:0);return n?(m>=n?n:0):[10,1].find(q=>m>=q)||0}
 if((k==='box'&&!op('box'))||(k==='sdraw'&&!op('skill')))return 0;
 if(k==='dg')return Object.keys(DG).some(d=>top_(S)>=DG[d].u&&((dleft(d)&&S.dlv[d])||(dgf(S.dlv[d]+1)<=S.best*.8&&!(S.dfp[d]&&power(S)<S.dfp[d]*1.15))))?1:0;
 if(k==='box'){const h=(S.tk||0)*3+Math.floor(S.jade/90)*30+(S.jade%90>=10?3:0);return n?(h>=n?n:0):[30].find(q=>h>=q)||0}
 if(k==='sdraw')return n?(S.pt>=n?n:0):[10,5,1].find(q=>S.pt>=q)||0;
 if(k==='merge')return Math.min(n||5,SK_.reduce((a,s)=>a+S.gear[s].reduce((b,g)=>b+(g.h?g.c/MG|0:0),0),0));
 if(k==='hone'){const e=Math.max(0,S.eq.sword),c=whet(tier('sword',e),S.gear.sword[e].l);return Math.min(n||3,Math.floor(S.whet/c/1.15))}
 if(k.slice(0,2)==='t_'){const t=k.slice(2),m=Math.max(S.coin,income()*40);for(const q of n?[n]:[200,100,50,30,20,10,5,3,1]){if(S.tr[t]+q>(TR[t].mx||1e9))continue;let c=0;for(let i=0;i<q;i++)c+=cost(t,S.tr[t]+i);if(c<=m||(n&&n<=5))return q}return 0}
 return 0}
// 우두머리에게 막혔을 때: 지금 가장 도움이 되는 것 하나
const stuck=()=>S.hold&&S.lz&&S.lz.f===S.best;
function help(last){const hp=S.lz.lack==='체력',a=hp?'t_hp':'t_atk',b=hp?'t_atk':'t_hp';if(power(S)>=S.lz.need&&last!=='boss')return['boss',1];for(const k of['merge',hp?'ar':'box','sdraw',a,hp?'box':'ch','hone','dg',b,'t_as','t_cd','t_cc']){if(k===last)continue;const n=canDo(k);if(n)return[k,n]}return null}
function guide(){const i=S.gq?S.gq.i+1:0,last=S.gq&&S.gq.k;let k,n=0;if(stuck()){const h=help(last);if(h){S.gq={i,k:h[0],to:GV[h[0]][1]()+h[1],n:h[1],s:S.lz.b};return}}if(i<G0.length){k=G0[i][0];n=canDo(k,G0[i][1])}for(let t=0;!n&&t<GC.length;t++){k=GC[(i+t)%GC.length];if(k!==last)n=canDo(k)}if(i>8&&last!=='rw'&&canDo('rw')){k='rw';n=1}for(const q of['hat','gup'])if(last!==q&&canDo(q)){k=q;n=1}if(!n){k='kill';n=canDo(k)}S.gq={i,k,to:GV[k][1]()+n,n}}
// 막혀서 못 하게 된 의뢰는 같은 번호의 다른 것으로 바꾼다
const swap=()=>{if(S.gq&&(S.gq.k==='up'||S.gq.k==='boss'||(stuck()&&S.gq.k==='kill'&&GV.kill[1]()<S.gq.to))){S.gq.i--;guide()}};
// 2분 동안 진전이 없으면 다른 의뢰로 바꾼다
function stale(){const q=S.gq;if(!q||q.k==='kill'||G.dg)return;const v=GV[q.k][1]();if(v>=q.to)return;if(q.v!==v){q.v=v;q.w=0}else if((q.w=(q.w||0)+1)>=6){S.gq.i--;guide()}}
const gqr0=()=>{const i=S.gq.i,b=Math.min(40,i>>2);if(i<40)return i%10===9?{jade:200+b,tk:10,pt:10}:i%5===4?{jade:80+b,tk:5,pt:5}:i%2?{jade:20+b,pt:2}:{jade:20+b,tk:2};if(i%10===9)return{jade:80,tk:5,pt:5};if(i%5===4)return{jade:30,tk:2,pt:1};if(S.gq.c==null)S.gq.c=Math.ceil(income()*120);return i%2?{coin:S.gq.c}:{whet:4+(top_(S)/10|0)}};
const gqr=()=>{const w=rx(gqr0());if(rk(S)>=2&&w.jade)w.jade=Math.round(w.jade*1.5);return w};
function gqGet(){const q=S.gq;if(GV[q.k][1]()<q.to)return null;const w=gqr();for(const k in w)pay(k,w[k]);guide();return w}
const DQ=[['kill',400],['boss',3],['box',30],['train',30],['hone',3],['merge',5],['dg',3]],DQR=rx({jade:30,tk:2}),DQL=rx({jade:150,tk:10,pt:10});
const dqOk=i=>(S.dc[DQ[i][0]]||0)>=DQ[i][1],dqAll=()=>DQ.every((_,i)=>S.dq[i]);
function dqGet(i){newDay();if(i==='all'){if(!dqAll()||S.dq.all)return null;S.dq.all=1;return payAll(DQL)}if(!dqOk(i)||S.dq[i])return null;S.dq[i]=1;return payAll(DQR)}
const nice=x=>{const e=Math.pow(10,Math.max(0,Math.floor(Math.log10(x))-1));return Math.round(x/e)*e};
const AC={floor:t=>25*(t+1),kill:t=>nice(1000*Math.pow(2.5,t)),boss:t=>nice(10*Math.pow(1.8,t)),sword:t=>t<6?10*(t+1):0,box:t=>nice(100*Math.pow(1.8,t)),hone:t=>nice(20*Math.pow(1.8,t)),merge:t=>nice(20*Math.pow(1.8,t)),dg:t=>nice(10*Math.pow(1.7,t)),train:t=>nice(100*Math.pow(2,t)),sdraw:t=>nice(20*Math.pow(1.8,t)),rn:t=>1+t*2};
const acv=k=>{const t=S.ac[k]||0;return{t,to:AC[k](t),v:GV[k][1](),w:rx({jade:30+10*Math.min(t,12),[t%2?'pt':'tk']:3+Math.min(t,7)})}};
function acGet(k){const a=acv(k);if(!a.to||a.v<a.to)return null;S.ac[k]=a.t+1;return payAll(a.w)}
const claimed=()=>did('rw',1);
// 도감 보상
const cxv=(t,k)=>{const l=S.cx[t][k]||0;if(t==='s'){const T=+k,a=T<5?T*10:50+(T-5)*5,n=T<5?10:5,v=S.gear.sword.slice(a,a+n).filter(g=>g.h).length;return{l,v,to:n,ok:!l&&v>=n}}const v=t==='m'?S.mk[k]||0:S.mk['boss'+k]||0,to=(t==='m'?mth:bth)(l);return{l,v,to,ok:v>=to}};
function cxGet(t,k){if(!cxv(t,k).ok)return null;S.cx[t][k]=(S.cx[t][k]||0)+1;re();return payAll(rx({jade:t==='s'?XJ[k]:t==='m'?20:40}))}
const cxKeys=()=>[...XA.map((_,i)=>['s',i]),...MK_.map(k=>['m',k]),...Array.from({length:nb()},(_,i)=>['b',i+1])];
// 순서 저장 칸


const todo=()=>({x:cxKeys().filter(q=>cxv(...q).ok).length,g:GV[S.gq.k][1]()>=S.gq.to?1:0,d:DQ.filter((_,i)=>dqOk(i)&&!S.dq[i]).length+(dqAll()&&!S.dq.all?1:0),a:Object.keys(AC).filter(k=>{const a=acv(k);return a.to&&a.v>=a.to}).length,dg:Object.keys(DG).filter(k=>top_(S)>=DG[k].u&&dleft(k)).length});
// 앞으로 열릴 것
function ahead(){const t=top_(S),o=[[3,'도깨비 장수와 상자'],[5,'비급과 검보'],[7,'굴']];for(const k in DG)o.push([DG[k].u,'던전 '+DG[k].n]);o.push([30,'수호령']);o.push([11,'보물과 신물이 상자에서 나옴'],[RF+1,'환생'],[SNU,'도전의 굴'],[31,'구역 대나무숲'],[61,'구역 저승 장터']);if(nb()>3)o.push([40,'우두머리 이무기'],[50,'우두머리 산군'],[60,'우두머리 저승사자'],[14,'새 적 어둑시니'],[32,'새 적 장산범과 까마귀 요괴'],[62,'새 적 달걀귀신과 불가사리']);return o.filter(q=>q[0]>t).sort((a,b)=>a[0]-b[0]).slice(0,5)}
const lbSave=win=>{const d={};for(const k in G.lb)d[k]=Math.round(G.lb[k]);S.lb={b:G.bi,f:S.f,win,t:Math.max(1,Math.round(tlm()-G.tl)),d}};
function lose(){if(G.dg){G.dg.win=0;return dgEnd('dead')}const b=G.boss;let nw=0;if(b){lbSave(0);S.lz=why();if(!S.mb){S.mb=1;nw=1}}G.en=[];G.pr=[];G.zn=[];G.later=[];G.cl=[];G.p.b=0;G.p.y=0;G.fl=Math.min(G.fl+1,5);S.f=Math.max(1,S.f-Math.pow(2,G.fl-1));if(S.f%10===0)S.f--;S.hold=1;swap();ev('lose',{boss:b,nw});floor(1);anim('run',.62)}
const slots=()=>SU.filter(u=>lvtop(S)>=u).length;
function go(f){G.dg=null;S.f=cl(f,1,S.best);S.hold=0;G.en=[];G.pr=[];G.zn=[];G.later=[];G.cl=[];G.p.b=0;G.p.y=0;if(G.p.hp<=0)G.p.hp=G.p.mhp;floor(1)}
// 사고 키우기
function train(k,n){let c=0;const mx=TR[k].mx||1e9;while(n-->0&&S.tr[k]<mx){const q=cost(k,S.tr[k]);if(S.coin<q)break;S.coin-=q;S.tr[k]++;c++}if(c){did('train',c);did('t_'+k,c);re()}return c}
const TW={atk:1,hp:1.3,as:.8,cc:.8,cd:1.3,gold:1.6};
function trainAll(dry){let c=0,sp=0,T0=dry&&Object.assign({},S.tr),C0=S.coin,ks=Object.keys(TR);for(;c<6000;){let b=null,m=1e999;for(const k of ks){if(S.tr[k]>=(TR[k].mx||1e9))continue;const q=cost(k,S.tr[k]);if(q*TW[k]<m){m=q*TW[k];b=k}}if(!b)break;const q=cost(b,S.tr[b]);if(q>S.coin)break;S.coin-=q;S.tr[b]++;c++}if(dry){sp=C0-S.coin;S.coin=C0;S.tr=T0;return sp}if(c){did('train',c);re()}return c}
const PB=[73.7,23,3,.2,.1],PT=[30,26,28,12,4],BL_=[0,100,400,1000,2200,4500,8000,13000,20000,30000],PITY=240;
const locked=()=>top_(S)<=10,blv=()=>BL_.filter(n=>S.box>=n).length; // 보물부터는 첫 우두머리를 이긴 뒤에
function odds(L,w){const q=((L||blv())-1)/9,o=PB.map((a,i)=>Math.round((a+(PT[i]-a)*q)*10)/10);o[0]=Math.round((100-o[1]-o[2]-o[3]-o[4])*10)/10;if((L||blv())<7){o[3]=Math.round((o[3]+o[4])*10)/10;o[4]=0}if(locked()&&!L){o[2]=Math.round((o[2]+o[3]+o[4])*10)/10;o[3]=o[4]=0}if(w&&w!=='sword'){for(const[i,k]of[[2,.7],[3,.5],[4,.5]]){const v=Math.round(o[i]*k*10)/10;o[0]+=o[i]-v;o[i]=v}o[0]=Math.round(o[0]*10)/10}return bst(o)}
const MG=4; // 합성에 드는 여벌. 가진 것까지 다섯 개
const o5=(L,w)=>w==='sword'&&L>=8?Math.min(50,Math.round((L-7)*(globalThis.O5||.1)*RATE*10)/10):0; // 귀물이 바로 나올 확률(%)
const BXN={sword:3,armor:1,charm:1}; // 뽑기권 한 장(옥구슬 10개)에 나오는 개수
function rollBox(n,min,max,w){w=w||'sword';const P0=S.pty,r=[],P=odds(max!=null?1:0,w),W=3/BXN[w];for(let i=0;i<n;i++){S.box+=W;P0[w]++;let x=Math.random()*100,t=0;while(t<4&&(x-=P[t])>=0)t++;if(locked())t=Math.min(t,2);if(max!=null)t=Math.min(t,max);else if(P0[w]>=pity(w)&&t<3&&!locked())t=3;const sure=min!=null&&i===n-1;if(sure&&t<min)t=min;if(max==null&&!locked()&&Math.random()*100<o5(blv(),w))t=5;if(t>=3)P0[w]=0;const s=w,k=t===5?50+(Math.random()*5|0):s==='sword'?t*10+(Math.random()*10|0):t,g=S.gear[s][k];const nw=!g.h;if(!g.h)g.h=1;else g.c++;r.push({s,t,i:k,nw})}did('box',n*W);if(w!=='sword')did(w==='armor'?'ar':'ch',n);lvUp();re();if(S.am&&S.tut>=9){merge();if(!S.mw)best()}return r}
const pity=w=>w==='sword'?PITY:PITY/3;
function box(n,w){const c=n===1?10:90;if(S.jade<c)return null;S.jade-=c;return rollBox(n*BXN[w||'sword'],null,null,w)}
// 뽑기권(비급)을 먼저 쓰고 모자란 만큼 옥구슬로 채운다. 열 장부터는 한 장에 9개
function cost2(k,t){const a=Math.min(t,S[k]||0),j=(t-a)*(t===1?10:9);return{a,j,ok:!j||(S.jf&&S.jade>=j),lack:Math.max(0,j-S.jade)}}
function drawB(w,t){const c=cost2('tk',t);if(!c.ok)return null;S.tk-=c.a;S.jade-=c.j;return rollBox(t*BXN[w],null,null,w)}
function drawS(t){const c=cost2('pt',t);if(!c.ok)return null;S.jade-=c.j;S.pt+=t-c.a;return sdraw(t)}
function tbox(w){const n=Math.min(10,S.tk||0);if(!n)return null;S.tk-=n;return rollBox(n*BXN[w||'sword'],null,null,w)}
function merge(){let n=0,hi=null;for(const s of SK_)for(let t=0;t<N[s];t++){const g=S.gear[s][t];while(g.h&&g.c>=MG){g.c-=MG;n++;if(t===N[s]-1)S.star[s]++;else{const u=S.gear[s][t+1];if(u.h)u.c++;else{u.h=1;if(s==='sword')hi=t+1}}}}if(n){did('merge',n);re()}G.mh=hi;return n}
function best(){let n=0;for(const s of SK_){let b=S.eq[s];const v=t=>t<0?0:itm(s,t,S.gear[s][t].l,S.star[s]);for(let t=0;t<N[s];t++)if(S.gear[s][t].h&&v(t)>v(b))b=t;if(s==='sword'){b=bestS(0);const q=bestS(1);if(q!==S.sb&&(S.sb>=0||q!==b)){S.sb=q;n++}}if(b!==S.eq[s]){S.eq[s]=b;n++}}if(n)re();return n}
function equip(s,t,b){if(S.gear[s][t].h){S.mw=1;if(b)S.sb=t;else{if(s==='sword'&&!(S.sb>=0))S.sb=S.eq.sword;S.eq[s]=t}re()}}
function hone(s,t){const g=S.gear[s][t],c=whet(tier(s,t),g.l);if(!g.h||S.whet<c)return false;S.whet-=c;g.l++;did('hone',1);re();return true}
function melt(s,t){const g=S.gear[s][t];if(!g.c)return 0;const n=g.c*[1,3,10,40,200,1000,5000][tier(s,t)];g.c=0;S.whet+=n;return n}
function learn(k){const c=lc(k);if(!S.sk.lv[k]||spare(k)<c)return false;S.sk.c[k]-=c;S.sk.lv[k]++;did('learn',1);re();return true}
// 빈 칸을 추천 순서로 채운다
function fill(){}



const lc=k=>1+((S.sk.lv[k]||1)/3|0),spare=k=>S.sk.c[k]||0;
const SB=[0,30,100,220,420,750,1200,1800,2600,3600],SE=[16,24,32,21,7],slv=()=>SB.filter(n=>(S.ct.sdraw||0)>=n).length,LJ=l=>20*l*RATE;
function sodds(L){const q=((L||slv())-1)/9,o=SP.map((a,i)=>Math.round((a+(SE[i]-a)*q)*10)/10);o[0]=Math.round((100-o[1]-o[2]-o[3]-o[4])*10)/10;return bst(o)}
// 뽑기 레벨이 오르면 옥구슬을 준다
function lvUp(){let j=0,n='';for(const[k,l]of[['bl',blv()],['sl',slv()]])while((S[k]||1)<l){S[k]=(S[k]||1)+1;j+=LJ(S[k]);n=S[k]}if(j){S.jade+=j;G.lu={l:n,j}}return j}
function sdraw(n,jade){const c=jade?(n>=10?n*9:n*10):n,w=jade?'jade':'pt';if(S[w]<c)return null;S[w]-=c;const r=[],P=sodds();for(let i=0;i<n;i++){S.sp++;let x=Math.random()*100,t=0;while(t<4&&(x-=P[t])>=0)t++;if(S.sp>=SPITY&&t<3)t=3;if(t>=3)S.sp=0;const k=pick(Object.keys(SG).filter(k=>SG[k]===t)),nw=!S.sk.lv[k];if(nw)S.sk.lv[k]=1;else S.sk.c[k]=spare(k)+1;r.push({k,t,nw})}did('sdraw',n);lvUp();fill();re();return r}
function learnAll(){let n=0;for(const k in S.sk.lv)if(SG[k]!=null)while(learn(k))n++;return n}

// 벌이 어림값. 방금 시작해 잰 값이 없어도 0이 되지 않는다
const income=()=>Math.max(S.rate||0,CN(S.f)*.3*G.st.gold),xinc=()=>Math.max(S.xr||0,XP(S.f)*.3*G.st.xp),cap=()=>(rk(S)>=5?18:12)*3600;
const OFF=.8,offR=()=>(S.rate||income()*.7)*OFF,offX=()=>(S.xr||xinc()*.7)*OFF; // 잰 값이 있으면 그대로 쓴다
function offline(now){const el=Math.max(0,(now-S.last)/1000),s=Math.min(el,cap());S.last=now;if(s<5)return null;const n=1+S.rb.night*RB.night.v,c=offR()*s*n,w=Math.floor(s/600*n)*RATE,j=Math.floor(s/900*n)*RATE,x=offX()*s*n;S.coin+=c;S.whet+=w;S.jade+=j;S.xp+=x;let l=0;while(S.xp>=need(S.lvl)){S.xp-=need(S.lvl);S.lvl++;S.pt+=RATE;l++}if(l){S.tlv=lvtop(S);fill();re()}if(S.kr&&S.gu){G.gk=gfor(S,'hunt');gXp(Math.round(s/20*S.kr*OFF))}return s<60?null:{s,c,w,j,l,full:el>cap()}}
function gift(){newDay();if(S.got)return 0;const q=GIFT[S.att%7];S.att++;S.got=1;S.jade+=q;return q}
const price=k=>SHOP[k].c||Math.ceil(Math.max(200,income()*3600*SHOP[k].h));
function buy(k){newDay();const q=SHOP[k],p=price(k);if((S.buy[k]||0)>=q.mx||S[q.pay]<p)return false;S[q.pay]-=p;S[q.get]+=q.q;S.buy[k]=(S.buy[k]||0)+1;return true}
function freeBox(){newDay();if(S.freeN)return null;S.freeN=1;return rollBox(3)}
function rebirth(){const g=soul(S.best);if(!g)return 0;G.dg=null;S.soul+=g;const r0=rk(S);S.rn++;G.rk=rk(S)>r0?payAll(rx({jade:200+100*rk(S),tk:20,pt:20})):null;S.top=top_(S);S.tlv=lvtop(S);S.best=S.f=Math.min(1+S.rb.step*RB.step.v,Math.max(1,Math.floor(S.top/2)));S.coin=0;S.lvl=1;S.xp=0;S.hold=0;S.lz=null;S.rate=S.xr=0;for(const k in S.tr)S.tr[k]=0;G.en=[];G.pr=[];G.zn=[];G.later=[];G.cl=[];G.p.b=0;G.p.y=0;G.fl=0;G.rs=G.rx=G.rt=0;if(S.gq&&S.gq.k.slice(0,2)==='t_'){S.gq.i--;guide()}re();G.p.hp=G.p.mhp;floor(1);return g}
function bless(k){const c=rcost(k);if(S.soul<c)return false;S.soul-=c;S.rb[k]++;re();return true}
const nextZone=()=>{const f=(Math.floor((S.f-1)/30)+1)*30+1;return{f,z:ZN[((f-1)/30|0)%3],n:f-S.f}};
// 의뢰가 데려갈 던전: 오늘 두 배인 곳이 먼저. 깰 만한 새 단계가 있으면 도전, 아니면 바로 받기
function dgPick(){const L=Object.keys(DG).filter(k=>top_(S)>=DG[k].u).map(k=>{const l=S.dlv[k],up=dgf(l+1)<=S.best*.8&&!(S.dfp[k]&&power(S)<S.dfp[k]*1.15),sw=l>0&&dleft(k)>0;return{k,n:up?l+1:l,sw:!up&&sw,ok:up||sw,d:dbl(k)?k==='egg'?.5:1:0}}).filter(q=>q.ok);return L.sort((a,b)=>b.d-a.d||S.dlv[a.k]-S.dlv[b.k])[0]||null}
root.MSF={fill(){for(const k of['jade','tk','pt','whet','cloth','soul'])S[k]=(S[k]||0)+1e6;S.coin+=income()*36e5+1e12;S.egg=(S.egg||0)+20;re()},all(){for(const s in S.gear)for(const q of S.gear[s]){q.h=1;q.c=Math.max(q.c||0,20)}for(const k in SK)S.sk.lv[k]=Math.max(S.sk.lv[k]||0,10);CO.forEach((q,i)=>{if(S.co.h[i]==null)S.co.h[i]=0});for(const k of GK)if(!S.gu.h[k])S.gu.h[k]={s:1,l:1,x:0,c:10};S.gu.g=1;best();re()},grow(){for(const k in S.gu.h){const q=S.gu.h[k];if(q.s<3)q.s++;else q.s=1;q.l=GCAP[q.s]}re()},floor(f){f=Math.max(1,Math.min(99999,f|0));S.best=S.f=f;S.top=Math.max(S.top||0,f);S.hold=0;S.lz=null;G.dg=null;gInit();re();go(f)},hatch(){for(const e of S.gu.e)e.t=0;re()},day(){S.day='';newDay()},pw(d){S.tr.atk=Math.max(0,S.tr.atk+d);S.tr.hp=Math.max(0,S.tr.hp+d);S.lvl=Math.max(1,S.lvl+Math.round(d/2));re()}};root.C={RATE,bossW,canDo,coDraw,coC2,COD,COX,COP,COL,GU,GK,GSN,GCAP,GUP,GPV,GMS,ES,EH_,gneed,gsl,gfor:m=>gfor(S,m),gpair:()=>gpair(S),gSet,gUp,eggDay,eggMake,eggIn,eggOpen,eggRdy,claimed,AM,offR:()=>offR(),MG,o5,BXN,pity,CO,COG,coV,coC,coSum,coUp,coWear,dgFrom,dgFit,SR,SNU,SNT,SNC,snR,snLeft,snNew,snW,snCo,snPick,snFrom,snIn,dgd:k=>k==='sn'?{n:'도전의 굴'}:DG[k],dgPick,WP,WB,wpk,wpm:i=>wpm(S,i),csw:()=>csw(S),sval:(i,b)=>sval(S,i,b),UL,op,MN,MS,MK_,XA,XJ,cxv,cxGet,cxKeys,RK,rk,tlm,cap,tbox,SB,slv,sodds,LJ,lvUp,SG,SP,SPITY,skOwn,spare,sdraw,learnAll,bowBook,bowPut,DG,DN,dbl,dgr,dleft,dgIn,dgOut,sweep,GV,DQ,DQR,DQL,dqOk,dqAll,dqGet,gqGet,gqr,AC,acv,acGet,todo,ahead,N,tier,owned,ownAll,ON,blv,BL:BL_,PITY,BW,bm,autoBook,autoFor,prAuto,prTog,prMove,prSword,prName,prUse,cdOf,hsw:()=>hsw(S),bsw:()=>bsw(S),snNd,snSkip,sweepAll,trainAll,cost2,drawB,drawS,locked,odds,nextZone,make,step,fresh,stats,power,train,cost,box,rollBox,merge,best,equip,hone,melt,learn,lc,ST,INFO,RB,RF,SHOP,GIFT,rcost,soul,income,gift,price,buy,freeBox,rebirth,bless,newDay,nextBoss,book,CB,TIP,offline,go,slots,re,need,whet,itm,tv,TR,SK,SLOT,GN,NAME,ZN,PB,SU,EN};if(typeof module!=='undefined')module.exports=root.C;
})(typeof window!=='undefined'?window:globalThis);
