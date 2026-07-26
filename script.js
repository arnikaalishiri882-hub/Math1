// آزمایشگاه مجموعه‌های ریاضی - script.js - V.4.40

const AppState = {
sets: new Map(),
nextSetId: 1,
universalSets: {
'ℕ': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
'𝕎': [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
'ℤ': [-10, -9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
'ℚ': [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2, 2.5, 3, 0.333, 0.666, 0.25, 0.75],
'ℝ': [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2, 2.5, 3, Math.PI, Math.E, Math.sqrt(2)],
'ℚ′': [Math.PI, Math.E, Math.sqrt(2), Math.sqrt(3), Math.sqrt(5), Math.sqrt(7)]
},
infiniteSetsInfo: {
'ℕ': '⚠️ مجموعه اعداد طبیعی (ℕ) یک مجموعه نامتناهی است. فقط اعداد ۱ تا ۲۰ به عنوان نمونه نمایش داده می‌شوند.',
'𝕎': '⚠️ مجموعه اعداد حسابی (𝕎) یک مجموعه نامتناهی است. فقط اعداد ۰ تا ۲۰ به عنوان نمونه نمایش داده می‌شوند.',
'ℤ': '⚠️ مجموعه اعداد صحیح (ℤ) یک مجموعه نامتناهی است. فقط اعداد -۱۰ تا ۱۰ به عنوان نمونه نمایش داده می‌شوند.',
'ℚ': '⚠️ مجموعه اعداد گویا (ℚ) یک مجموعه نامتناهی و چگال است. فقط یک زیرمجموعه نمونه نمایش داده می‌شود.',
'ℝ': '⚠️ مجموعه اعداد حقیقی (ℝ) یک مجموعه نامتناهی و ناشمارا است. فقط یک زیرمجموعه نمونه نمایش داده می‌شود.',
'ℚ′': '⚠️ مجموعه اعداد گنگ (ℚ′) یک مجموعه نامتناهی و ناشمارا است. فقط چند نمونه از اعداد گنگ معروف نمایش داده می‌شود.'
}
};

function isInUniversalSet(num, setName) {
if (typeof num !== 'number' || isNaN(num)) return false;
switch(setName) {
case 'ℕ': return Number.isInteger(num) && num >= 1;
case '𝕎': return Number.isInteger(num) && num >= 0;
case 'ℤ': return Number.isInteger(num);
case 'ℚ': return typeof num === 'number' && isFinite(num);
case 'ℝ': return typeof num === 'number' && isFinite(num);
case 'ℚ′': return typeof num === 'number' && isFinite(num) && !Number.isInteger(num);
default: return false;
}
}

function isSubsetOfUniversal(setNameA, setNameB) {
const hierarchy = { 'ℕ': 1, '𝕎': 2, 'ℤ': 3, 'ℚ': 4, 'ℝ': 5, 'ℚ′': 6 };
if (setNameA === setNameB) return true;
if (setNameA === 'ℚ′' && setNameB === 'ℝ') return true;
return (hierarchy[setNameA] || 0) < (hierarchy[setNameB] || 0);
}

function getSubsetReason(a, b) {
const reasons = {
'ℕ_ℤ': 'همه اعداد طبیعی جزو اعداد صحیح هستند.',
'ℕ_ℝ': 'همه اعداد طبیعی جزو اعداد حقیقی هستند.',
'ℕ_ℚ': 'همه اعداد طبیعی جزو اعداد گویا هستند.',
'𝕎_ℤ': 'همه اعداد حسابی جزو اعداد صحیح هستند.',
'𝕎_ℝ': 'همه اعداد حسابی جزو اعداد حقیقی هستند.',
'ℤ_ℚ': 'همه اعداد صحیح جزو اعداد گویا هستند.',
'ℤ_ℝ': 'همه اعداد صحیح جزو اعداد حقیقی هستند.',
'ℚ_ℝ': 'همه اعداد گویا جزو اعداد حقیقی هستند.',
'ℚ′_ℝ': 'همه اعداد گنگ جزو اعداد حقیقی هستند.',
'ℕ_𝕎': 'همه اعداد طبیعی جزو اعداد حسابی هستند.'
};
return reasons[a + '_' + b] || ${a} ⊆ ${b} طبق سلسله‌مراتب.;
}

function getNotSubsetReason(a, b) {
const reasons = {
'ℤ_ℕ': 'اعداد ۰ و منفی در ℤ هستند ولی در ℕ نیستند.',
'ℝ_ℕ': 'اعداد منفی و اعشاری در ℝ هستند ولی در ℕ نیستند.',
'ℝ_ℤ': 'اعداد اعشاری در ℝ هستند ولی در ℤ نیستند.',
'ℚ_ℤ': 'کسرها در ℚ هستند ولی در ℤ نیستند.',
'𝕎_ℕ': 'عدد ۰ در 𝕎 هست ولی در ℕ نیست.',
'ℚ′_ℚ': 'اعداد گنگ در ℚ′ هستند ولی در ℚ نیستند.'
};
return reasons[a + '_' + b] || اعضایی در ${a} وجود دارد که در ${b} نیستند.;
}

const HistoryManager = {
history: [],
currentIndex: -1,
maxHistorySize: 20,
getCurrentStateForHistory() { return { sets: Array.from(AppState.sets.entries()), nextSetId: AppState.nextSetId }; },
pushState(state) { const cs=JSON.stringify(this.getCurrentStateForHistory()),ns=JSON.stringify(state); if(cs===ns)return; this.history=this.history.slice(0,this.currentIndex+1); const sc={sets:Array.from(state.sets.entries()),nextSetId:state.nextSetId,timestamp:Date.now()}; this.history.push(sc); if(this.history.length>this.maxHistorySize)this.history.shift(); this.currentIndex=this.history.length-1; this.updateUndoButton(); },
undo() { if(this.currentIndex>0){this.currentIndex--;const s=this.history[this.currentIndex];this.restoreState(s);return s;} return null; },
restoreState(s) { AppState.sets=new Map(s.sets); AppState.nextSetId=s.nextSetId; StorageManager.saveState(); this.updateUndoButton(); updateStats(); },
updateUndoButton() { const b=document.getElementById('undoBtn'); if(b)b.disabled=this.currentIndex<=0; },
clearHistory() { this.history=[]; this.currentIndex=-1; this.updateUndoButton(); }
};

const InputTracker = {
activeInput: null,
init() { document.addEventListener('focusin',(e)=>{if(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'){this.activeInput=e.target;}}); },
getActiveInput() { const ta=document.activeElement; if(ta&&(ta.tagName==="INPUT"||ta.tagName==="TEXTAREA")){this.activeInput=ta;return ta;} return this.activeInput; }
};

const StorageManager = {
STORAGE_KEY: 'setLabState_v2',
saveState() { try{const s={...HistoryManager.getCurrentStateForHistory(),version:'2.0',lastSaved:Date.now()}; localStorage.setItem(this.STORAGE_KEY,JSON.stringify(s)); return true; }catch(e){return false;} },
clearAllData() { try{localStorage.removeItem(this.STORAGE_KEY);}catch(e){} }
};

function hasUniversalSet(expr) { return /[ℕ𝕎ℤℚℝℚ′]/.test(expr) || /طبیعی|حسابی|صحیح|گویا|حقیقی|گنگ/.test(expr); }
function isOneSidedCondition(expr) { const cl=expr.replace(/\s+/g,''); const nums=cl.match(/-?\d+(.\d+)?/g)||[]; const un=[...new Set(nums.map(Number))]; if(un.length>=2){const fi=cl.search(/-?\d/); const ln=cl.match(/-?\d+(.\d+)?/g)?.pop()||''; const li=cl.lastIndexOf(ln); const xi=cl.indexOf('x'); if(xi>-1&&fi<xi&&xi<li)return false; if(/(\d)[<>≤≥]=?x[<>≤≥]=?(\d)/.test(cl))return false;} if(un.length<=1&&hasUniversalSet(expr))return true; return hasUniversalSet(expr)&&!/(\d)[<>≤≥]=?x[<>≤≥]=?(\d)/.test(cl); }
function detectConditionDirection(expr) { const cl=expr.replace(/\s+/g,''); let d='none',t=null; const pts=[{regex:/x>=(-?\d+.?\d*)/,dir:'>='},{regex:/x≥(-?\d+.?\d*)/,dir:'>='},{regex:/x>(-?\d+.?\d*)/,dir:'>'},{regex:/x<=(-?\d+.?\d*)/,dir:'<='},{regex:/x≤(-?\d+.?\d*)/,dir:'<='},{regex:/x<(-?\d+.?\d*)/,dir:'<'}]; for(const p of pts){const m=cl.match(p.regex); if(m){d=p.dir;t=parseFloat(m[1]);break;}} return {direction:d,threshold:t}; }
function generateInfiniteSample(sn,dir,th,count=10) { const s=[]; if(sn==='ℤ'||sn==='ℕ'||sn==='𝕎'){if(dir==='>='||dir==='>'){let st=dir==='>'?Math.ceil(th+1):Math.ceil(th); if(sn==='ℕ'&&st<1)st=1; if(sn==='𝕎'&&st<0)st=0; for(let i=0;i<count;i++)s.push(st+i);}else if(dir==='<='||dir==='<'){let st=dir==='<'?Math.floor(th-1):Math.floor(th); if(sn==='ℕ'&&st<1)st=1; if(sn==='𝕎'&&st<0)st=0; for(let i=0;i<count;i++){s.push(st-i);} s.reverse();}} return s; }

function formatInfiniteSet(elements, infinityType = 'none') {
if(!elements || elements.length === 0) return '{ ... }';

const sorted = [...elements].sort((a,b) => a - b);
const maxDisplay = 10;
let display = sorted.slice(0, maxDisplay);

if(infinityType === 'left') {
return { ..., ${display.join(', ')} }; } else if(infinityType === 'right') { return{ ${display.join(', ')}, ... };
} else if(infinityType === 'both') {
return { ..., ${display.join(', ')}, ... }; } else { if(sorted.length &gt; maxDisplay) { return{ ${display.join(', ')}, ... (${sorted.length} عضو) }; } return{ ${sorted.join(', ')} };
}
}

function detectInfinityType(expression, elements) {
const l = expression.toLowerCase();

if(l.includes('کمتر از') || l.includes('کوچکتر از') || l.includes('<')) {
return 'left';
}
if(l.includes('بزرگتر از') || l.includes('بیشتر از') || l.includes('>')) {
return 'right';
}

if(l.includes('صحیح') || l.includes('ℤ')) {
if(!l.includes('بین') && !l.includes('تا')) {
return 'both';
}
}

if(l.includes('طبیعی') || l.includes('ℕ') || l.includes('حسابی') || l.includes('𝕎')) {
return 'left';
}

return 'none';
}

const SymbolicParser = {
universalSets: {
'ℕ': [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],
'𝕎': [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],
'ℤ': [-10,-9,-8,-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7,8,9,10],
'ℚ': [-2,-1.5,-1,-0.5,0,0.5,1,1.5,2,2.5,3,0.333,0.666,0.25,0.75],
'ℝ': [-2,-1.5,-1,-0.5,0,0.5,1,1.5,2,2.5,3,Math.PI,Math.E,Math.sqrt(2)],
'ℚ′': [Math.PI,Math.E,Math.sqrt(2),Math.sqrt(3),Math.sqrt(5),Math.sqrt(7)]
},
parse(e) { try { if(!e||e.trim()==='')return[]; const c=this.cleanExpression(e); if(c.includes('{')&&c.includes('}'))return this.parseSetNotation(c); return this.parseSimpleExpression(c); } catch(err) { throw new Error(خطا: ${err.message}`); } },
cleanExpression(e) { return e.replace(/\s+/g,' ').replace(/\/g,'').trim(); },
parseSetNotation(e) { const c=this.extractSetContent(e); if(!c.includes('|'))return this.parseSimpleSet(c); return this.parseSetBuilderNotation(c); },
extractSetContent(e) { const s=e.indexOf('{'),ed=e.lastIndexOf('}'); if(s===-1||ed===-1||s>=ed)throw new Error('ساختار آکولاد نامعتبر'); return e.substring(s+1,ed).trim(); },
parseSimpleSet(c) { const i=c.split(',').map(x=>x.trim()).filter(x=>x!==''); const r=[]; for(const x of i){if(x==='∅')return[]; const n=Number(x); r.push(!isNaN(n)&&x.trim()!==''?n:x);} return this.removeDuplicates(r); },
parseSetBuilderNotation(c) { const p=c.split('|').map(x=>x.trim()); if(p.length!==2)throw new Error('فرمت نامعتبر'); return this.generateFromConditions(p[1].split(',').map(x=>x.trim()).filter(x=>x)); },
parseSimpleExpression(e) {
const l=e.toLowerCase();
if(l.includes('فرد'))return this.generateOddNumbers(e);
if(l.includes('زوج'))return this.generateEvenNumbers(e);
if(l.includes('اول'))return this.generatePrimeNumbers(e);
if(l.includes('بین')||l.includes('تا'))return this.generateRange(e);
if(l.includes('کمتر از') || l.includes('کوچکتر از')) return this.generateLessThan(e);
if(l.includes('بزرگتر از') || l.includes('بیشتر از')) return this.generateGreaterThan(e);
const n=this.extractAllNumbers(e);
if(n.length>0)return n;
throw new Error('عبارت قابل تشخیص نیست');
},
generateLessThan(e) {
const n = this.extractAllNumbers(e);
const sn = this.getBaseSetName(e);
if(n.length > 0) {
const limit = n[0];
if(sn === 'ℕ') {
const r = [];
for(let i=1; i<limit; i++) r.push(i);
return r;
}
if(sn === '𝕎') {
const r = [];
for(let i=0; i<limit; i++) r.push(i);
return r;
}
if(sn === 'ℤ') {
const r = [];
const start = Math.max(-10, -(Math.abs(limit)+5));
for(let i=start; i<limit; i++) r.push(i);
return r;
}
const r = [];
for(let i=0; i<limit; i++) r.push(i);
return r;
}
return [0,1,2,3,4];
},
generateGreaterThan(e) {
const n = this.extractAllNumbers(e);
const sn = this.getBaseSetName(e);
if(n.length > 0) {
const limit = n[0];
const r = [];
if(sn === 'ℕ') {
for(let i=limit+1; i<=limit+10; i++) r.push(i);
return r;
}
if(sn === 'ℤ') {
for(let i=limit+1; i<=limit+10; i++) r.push(i);
return r;
}
for(let i=limit+1; i<=limit+10; i++) r.push(i);
return r;
}
return [1,2,3,4,5];
},
getBaseSetName(e) {
const l = e;
if(/ℕ|طبیعی/.test(l)) return 'ℕ';
if(/𝕎|حسابی/.test(l)) return '𝕎';
if(/ℤ|صحیح/.test(l)) return 'ℤ';
if(/ℚ|گویا/.test(l)) return 'ℚ';
if(/ℝ|حقیقی/.test(l)) return 'ℝ';
if(/ℚ′|گنگ/.test(l)) return 'ℚ′';
return null;
},
generateFromConditions(c) { let b=this.getBaseSet(c); for(const cond of c)b=this.applyCondition(b,cond); return this.removeDuplicates(b); },
getBaseSet(c) { for(const cond of c){for(const [sn,sv] of Object.entries(this.universalSets)){if(cond.includes(sn))return[...sv];} const ps={'طبیعی':'ℕ','حسابی':'𝕎','صحیح':'ℤ','گویا':'ℚ','حقیقی':'ℝ','گنگ':'ℚ′'}; for(const [pn,sn] of Object.entries(ps)){if(cond.includes(pn))return[...this.universalSets[sn]];}} return Array.from({length:41},(_,i)=>i-20); },
applyCondition(s,c) { return this.isNumericCondition(c)?this.applyNumericCondition(s,c):this.applySpecialCondition(s,c.toLowerCase()); },
isNumericCondition(c) { return /[<>≤≥]=?|-?\d/.test(c); },
applyNumericCondition(s,c) { const n=this.extractAllNumbers(c); if(n.length===0)return s; const cc=c.replace(/\s+/g,''); const rps=[{regex:/(-?\d+.?\d*)<x<(-?\d+.?\d*)/,h:m=>({t:'range',l:parseFloat(m[1]),u:parseFloat(m[2]),ls:true,us:true})},{regex:/(-?\d+.?\d*)<x<=(-?\d+.?\d*)/,h:m=>({t:'range',l:parseFloat(m[1]),u:parseFloat(m[2]),ls:true,us:false})},{regex:/(-?\d+.?\d*)<x≤(-?\d+.?\d*)/,h:m=>({t:'range',l:parseFloat(m[1]),u:parseFloat(m[2]),ls:true,us:false})},{regex:/(-?\d+.?\d*)<=x<(-?\d+.?\d*)/,h:m=>({t:'range',l:parseFloat(m[1]),u:parseFloat(m[2]),ls:false,us:true})},{regex:/(-?\d+.?\d*)≤x<(-?\d+.?\d*)/,h:m=>({t:'range',l:parseFloat(m[1]),u:parseFloat(m[2]),ls:false,us:true})},{regex:/(-?\d+.?\d*)<=x<=(-?\d+.?\d*)/,h:m=>({t:'range',l:parseFloat(m[1]),u:parseFloat(m[2]),ls:false,us:false})},{regex:/(-?\d+.?\d*)≤x≤(-?\d+.?\d*)/,h:m=>({t:'range',l:parseFloat(m[1]),u:parseFloat(m[2]),ls:false,us:false})}]; for(const pt of rps){const m=cc.match(pt.regex);if(m){const r=pt.h(m);return s.filter(x=>(r.ls?x>r.l:x>=r.l)&&(r.us?x<r.u:x<=r.u));}} const sps=[{regex:/x>=(-?\d+.?\d*)/,op:'>='},{regex:/x≥(-?\d+.?\d*)/,op:'>='},{regex:/x>(-?\d+.?\d*)/,op:'>'},{regex:/x<=(-?\d+.?\d*)/,op:'<='},{regex:/x≤(-?\d+.?\d*)/,op:'<='},{regex:/x<(-?\d+.?\d*)/,op:'<'}]; for(const pt of sps){const m=cc.match(pt.regex);if(m){const v=parseFloat(m[1]);switch(pt.op){case'>':return s.filter(x=>x>v);case'>=':return s.filter(x=>x>=v);case'<':return s.filter(x=>x<v);case'<=':return s.filter(x=>x<=v);}}} if(n.length>=2){const lo=Math.min(n[0],n[1]),hi=Math.max(n[0],n[1]);return s.filter(x=>x>=lo&&x<=hi);} return s; },
applySpecialCondition(s,c) { if(c.includes('فرد')||c.includes('odd'))return s.filter(x=>typeof x==='number'&&Math.abs(x%2)===1); if(c.includes('زوج')||c.includes('even'))return s.filter(x=>typeof x==='number'&&x%2===0); if(c.includes('اول')||c.includes('prime'))return s.filter(x=>typeof x==='number'&&this.isPrime(x)); return s; },
generateOddNumbers(e) { const n=this.extractAllNumbers(e); let s=1,ed=10; if(n.length>=2){s=Math.min(n[0],n[1]);ed=Math.max(n[0],n[1]);}else if(n.length===1)ed=n[0]; const r=[]; for(let i=s;i<=ed;i++){if(Math.abs(i%2)===1)r.push(i);} return r; },
generateEvenNumbers(e) { const n=this.extractAllNumbers(e); let s=2,ed=10; if(n.length>=2){s=Math.min(n[0],n[1]);ed=Math.max(n[0],n[1]);}else if(n.length===1)ed=n[0]; const r=[]; for(let i=s;i<=ed;i++){if(i%2===0)r.push(i);} return r; },
generatePrimeNumbers(e) { const n=this.extractAllNumbers(e); const lim=n.length>0?Math.max(...n):20; const st=n.length>1?Math.min(...n):2; const r=[]; for(let i=Math.max(2,st);i<=lim;i++){if(this.isPrime(i))r.push(i);} return r; },
generateRange(e) { const n=this.extractAllNumbers(e); if(n.length<2)throw new Error('حداقل دو عدد'); const s=Math.min(n[0],n[1]),ed=Math.max(n[0],n[1]),r=[]; for(let i=s;i<=ed;i++)r.push(i); return r; },
extractAllNumbers(t) { const n=[],m=t.match(/-?\d+(.\d+)?/g)||[]; for(const x of m){const num=parseFloat(x); if(!isNaN(num))n.push(num);} return n; },
isPrime(n) { if(n<2||!Number.isInteger(n))return false; if(n===2)return true; if(n%2===0)return false; for(let i=3;i<=Math.sqrt(n);i+=2){if(n%i===0)return false;} return true; },
removeDuplicates(a) { return [...new Set(a)].sort((a,b)=>typeof a==='number'&&typeof b==='number'?a-b:String(a).localeCompare(String(b))); }
};

function isPrime(n) { if(n<2||!Number.isInteger(n))return false; if(n===2)return true; if(n%2===0)return false; for(let i=3;i<=Math.sqrt(n);i+=2)if(n%i===0)return false; return true; }
function generatePrimeNumbersInRange(s,e) { const p=[]; for(let i=Math.max(2,s);i<=e;i++)if(isPrime(i))p.push(i); return p; }
function generatePrimeNumbers(l) { const p=[]; for(let i=2;i<=l;i++)if(isPrime(i))p.push(i); return p; }
function extractNumbers(t) { const n=[]; const r=/-?\d+(.\d+)?/g; let m; while((m=r.exec(t))!==null)n.push(parseFloat(m[0])); return n; }
function removeDuplicatesWithWarning(e) { if(!Array.isArray(e))return[]; const seen=new Set(),u=[],d=[]; e.forEach(i=>{let p=i; if(typeof i==='string'&&i.trim()!==''&&!isNaN(Number(i)))p=Number(i); const k=p; if(seen.has(k))d.push(i); else{seen.add(k);u.push(p);}}); if(d.length>0)showMessage(``${d.length} عضو تکراری حذف شد`,'warning',3000); return u.sort((a,b)=>typeof a==='number'&&typeof b==='number'?a-b:String(a).localeCompare(String(b))); }

const SetOperationsTests = { runAllTests() { try { console.assert(JSON.stringify(union([1,2,3],[3,4,5]))===JSON.stringify([1,2,3,4,5])); console.assert(JSON.stringify(intersection([1,2,3],[2,3,4]))===JSON.stringify([2,3])); console.assert(JSON.stringify(difference([1,2,3,4],[3,4,5]))===JSON.stringify([1,2])); console.assert(JSON.stringify(symmetricDifference([1,2,3],[2,3,4]))===JSON.stringify([1,4])); console.assert(isSubsetOf([1,2],[1,2,3])===true); console.log('✅ All tests passed!'); } catch(e) { console.error('❌ Tests failed:', e); } } };

function union(a,b) { return [...new Set([...a,...b])].sort((x,y)=>typeof x==='number'&&typeof y==='number'?x-y:String(x).localeCompare(String(y))); }
function intersection(a,b) { const s=new Set(b); return a.filter(x=>s.has(x)).sort((x,y)=>typeof x==='number'&&typeof y==='number'?x-y:String(x).localeCompare(String(y))); }
function difference(a,b) { const s=new Set(b); return a.filter(x=>!s.has(x)).sort((x,y)=>typeof x==='number'&&typeof y==='number'?x-y:String(x).localeCompare(String(y))); }
function symmetricDifference(a,b) { return union(difference(a,b),difference(b,a)); }
function isSubsetOf(a,b) { const s=new Set(b); return a.every(x=>s.has(x)); }

function showMessage(m,t='info',d=5000) { const c=document.getElementById('systemMessages'); if(!c)return; const div=document.createElement('div'); div.className=${t}-message message-fade; div.textContent=m; c.appendChild(div); setTimeout(()=&gt;{if(div.parentNode){div.style.opacity='0';div.style.transform='translateX(100%)';setTimeout(()=&gt;{if(div.parentNode)div.parentNode.removeChild(div);},300);}},d); } function formatSet(e) { if(!e || e.length===0) return '∅'; const sorted = [...e].sort((a,b) =&gt; a - b); if(sorted.length &gt; 50){ const first = sorted.slice(0, 30); return{ ${first.join(', ')}, ... (${sorted.length} عضو) }; } return{ ${sorted.join(', ')} };
}
function parseSet(i) { if(!i||i.trim()==='')return[]; const e=i.split(',').map(x=>x.trim()).filter(x=>x!==''); return removeDuplicatesWithWarning(e.map(x=>{if(x==='∅')return[]; const n=Number(x); return !isNaN(n)&&x.trim()!==''?n:x;}).flat()); }
function parseSymbolicExpression(e) { return SymbolicParser.parse(e); }

function parseVerbalDescription(d) {
try {
if(!d||typeof d!=='string')return { elements: [1,2,3,4,5], infinityType: 'none' };
const l=d.toLowerCase().trim();
let r=[];
let infinityType = 'none';
let limit = 0;

if(l.includes('کمتر از') || l.includes('کوچکتر از')) {
const n = extractNumbers(l);
if(n.length > 0) {
limit = n[0];
if(l.includes('صحیح') || l.includes('ℤ')) {
infinityType = 'left';
const start = Math.max(-10, -(Math.abs(limit)+5));
for(let i=start; i<limit; i++) r.push(i);
return { elements: r, infinityType: 'left', limit: limit };
}
if(l.includes('طبیعی') || l.includes('ℕ')) {
infinityType = 'left';
for(let i=1; i<limit; i++) r.push(i);
return { elements: r, infinityType: 'left', limit: limit };
}
if(l.includes('حسابی') || l.includes('𝕎')) {
infinityType = 'left';
for(let i=0; i<limit; i++) r.push(i);
return { elements: r, infinityType: 'left', limit: limit };
}
}
}

if(l.includes('بزرگتر از') || l.includes('بیشتر از')) {
const n = extractNumbers(l);
if(n.length > 0) {
limit = n[0];
if(l.includes('صحیح') || l.includes('ℤ') || l.includes('طبیعی') || l.includes('ℕ')) {
infinityType = 'right';
for(let i=limit+1; i<=limit+10; i++) r.push(i);
return { elements: r, infinityType: 'right', limit: limit };
}
}
}

if(l.includes('اول')){const n=extractNumbers(l);if(l.includes('بین')&&n.length>=2)return { elements: generatePrimeNumbersInRange(Math.max(2,Math.min(n[0],n[1])),Math.max(n[0],n[1])), infinityType: 'none' };if((l.includes('کوچکتر')||l.includes('کمتر'))&&n.length>0)return { elements: generatePrimeNumbers(Math.max(2,n[0]-1)), infinityType: 'left' };return { elements: generatePrimeNumbers(20), infinityType: 'none' };}

if(l.includes('فرد')){const n=extractNumbers(l);if(l.includes('بین')&&n.length>=2){const s=Math.min(n[0],n[1]),e=Math.max(n[0],n[1]);for(let i=s;i<=e;i++){if(Math.abs(i%2)===1)r.push(i);}return { elements: r, infinityType: 'none' };}if((l.includes('کوچکتر')||l.includes('کمتر'))&&n.length>0){for(let i=1;i<n[0];i+=2)r.push(i);return { elements: r, infinityType: 'left' };}return { elements: [1,3,5,7,9], infinityType: 'none' };}

if(l.includes('زوج')){const n=extractNumbers(l);if(l.includes('بین')&&n.length>=2){const s=Math.min(n[0],n[1]),e=Math.max(n[0],n[1]);for(let i=s;i<=e;i++){if(i%2===0)r.push(i);}return { elements: r, infinityType: 'none' };}if((l.includes('کوچکتر')||l.includes('کمتر'))&&n.length>0){for(let i=2;i<n[0];i+=2)r.push(i);return { elements: r, infinityType: 'left' };}if(l.includes('صحیح') && !l.includes('بین')) {
for(let i=-10; i<=10; i+=2) r.push(i);
return { elements: r, infinityType: 'both' };
}
return { elements: [2,4,6,8,10], infinityType: 'none' };}

if(l.includes('بین')||l.includes('تا')){const n=extractNumbers(l);if(n.length>=2){let s=Math.min(n[0],n[1]),e=Math.max(n[0],n[1]);if(e-s>5000){showMessage('⚠️ تعداد اعضای مجموعه خیلی زیاد است (>5000). لطفاً بازه کوچک‌تری انتخاب کنید.','warning',6000);e=s+100;}if(l.includes('صحیح')||l.includes('عدد')){for(let i=Math.ceil(s);i<=Math.floor(e);i++)r.push(i);}else if(l.includes('طبیعی')){for(let i=Math.max(1,Math.ceil(s));i<=Math.floor(e);i++)r.push(i);}else if(l.includes('حسابی')){for(let i=Math.max(0,Math.ceil(s));i<=Math.floor(e);i++)r.push(i);}else{for(let i=Math.ceil(s);i<=Math.floor(e);i++)r.push(i);}return { elements: r, infinityType: 'none' };}}

if(l.includes('صحیح') || l.includes('ℤ')) {
if(!l.includes('بین') && !l.includes('تا') && !l.includes('کمتر') && !l.includes('بزرگتر')) {
for(let i=-10; i<=10; i++) r.push(i);
return { elements: r, infinityType: 'both' };
}
}

if(l.includes('طبیعی') || l.includes('ℕ')) {
if(!l.includes('بین') && !l.includes('تا') && !l.includes('کمتر') && !l.includes('بزرگتر')) {
for(let i=1; i<=10; i++) r.push(i);
return { elements: r, infinityType: 'left' };
}
}

const nums=extractNumbers(l);if(nums.length>0)return { elements: removeDuplicatesWithWarning(nums), infinityType: 'none' };
return { elements: [1,2,3,4,5], infinityType: 'none' };
} catch(err) { showMessage(خطا: ${err.message}`,'error'); return { elements: [1,2,3,4,5], infinityType: 'none' }; }
}

function getTypeName(t) { const m={symbolic:'نمادین',verbal:'کلامی',normal:'عادی',universal:'جهانی',quick:'سریع',operation:'عملیات'}; return m[t]||t; }
function getSetPersianName(n) { const m={'ℕ':'اعداد طبیعی','𝕎':'اعداد حسابی','ℤ':'اعداد صحیح','ℚ':'اعداد گویا','ℝ':'اعداد حقیقی','ℚ′':'اعداد گنگ'}; return m[n]||n; }
function getUniversalSetName(expr) { const m=expr.match(/[ℕ𝕎ℤℚℝℚ′]/); if(m)return m[0]; if(/طبیعی/.test(expr))return'ℕ'; if(/حسابی/.test(expr))return'𝕎'; if(/صحیح/.test(expr))return'ℤ'; if(/گویا/.test(expr))return'ℚ'; if(/حقیقی/.test(expr))return'ℝ'; if(/گنگ/.test(expr))return'ℚ′'; return null; }

function updateStats() { document.getElementById('sets-count').textContent=AppState.sets.size; let t=0; AppState.sets.forEach(d=>{t+=d.elements?d.elements.length:0;}); document.getElementById('elements-count').textContent=t; document.getElementById('active-sets-count').textContent=AppState.sets.size; document.getElementById('total-elements-count').textContent=t; }
function quickCreateSet(n,e) { if(AppState.sets.has(n)){showMessage(مجموعه "${n}" از قبل وجود دارد,'warning');return;} const u=removeDuplicatesWithWarning(e); AppState.sets.set(n,{type:'quick',elements:u,infinityType:'none',createdAt:new Date().toISOString()}); HistoryManager.pushState(HistoryManager.getCurrentStateForHistory()); StorageManager.saveState(); updateStats(); showMessage(✅ مجموعه "{formatSet(u)}`,'success'); showAllSets(); }

function convertNormalToSymbolic() { const i=document.getElementById('convertInput').value.trim(); if(!i){showMessage('لطفاً اعضا را وارد کنید','error');return;} const e=parseSet(i); if(e.length===0){showMessage('مجموعه خالی است','warning');return;} const ne=e.filter(x=>typeof x==='number'); if(ne.length===0){document.getElementById('convertResult').innerHTML=<p&gt;&lt;strong&gt;مجموعه نمادین:&lt;/strong&gt;&lt;/p&gt;&lt;div class="conversion-box"&gt;{ ${e.join(', ')} }</div>;return;} const min=Math.min(...ne),max=Math.max(...ne); let us='ℤ'; if(ne.every(x=&gt;x&gt;=1&&Number.isInteger(x)))us='ℕ'; else if(ne.every(x=&gt;x&gt;=0&&Number.isInteger(x)))us='𝕎'; const ao=ne.every(x=&gt;Math.abs(x%2)===1),ae=ne.every(x=&gt;x%2===0),ap=ne.every(x=&gt;isPrime(x))&&min&gt;=2,fr=ne.length===(max-min+1); let ex=''; if(ao&&fr)ex={ x | x ∈ ${us}, ${min} ≤ x ≤ ${max}, x فرد }; else if(ae&&fr)ex={ x | x ∈ ${us}, ${min} ≤ x ≤ ${max}, x زوج }; else if(ap)ex={ x | x ∈ ${us}, x اول, ${min} ≤ x ≤ ${max} }; else if(fr)ex={ x | x ∈ ${us}, ${min} ≤ x ≤ ${max} }; else ex={ ${e.join(', ')} }; document.getElementById('convertResult').innerHTML=<p&gt;&lt;strong&gt;اصلی:&lt;/strong&gt;&lt;/p&gt;&lt;div class="conversion-box"&gt;${formatSet(e)}</div><div class="conversion-arrow">⬇️</div><p><strong>نمادین:</strong></p><div class="conversion-box">${ex}&lt;/div>; document.getElementById('convertResult').style.display='block'; }
function convertNormalToVerbal() { const i=document.getElementById('convertInput').value.trim(); if(!i){showMessage('لطفاً اعضا را وارد کنید','error');return;} const e=parseSet(i); if(e.length===0){showMessage('مجموعه خالی است','warning');return;} const ne=e.filter(x=>typeof x==='number'); if(ne.length===0){document.getElementById('convertResult').innerHTML=<p&gt;&lt;strong&gt;کلامی:&lt;/strong&gt;&lt;/p&gt;&lt;div class="conversion-box"&gt;مجموعه‌ای شامل: ${e.join('، ')}</div>;document.getElementById('convertResult').style.display='block';return;} const min=Math.min(...ne),max=Math.max(...ne),ao=ne.every(x=&gt;Math.abs(x%2)===1),ae=ne.every(x=&gt;x%2===0),ap=ne.every(x=&gt;isPrime(x))&&min&gt;=2,fr=ne.length===(max-min+1),isInt=ne.every(x=&gt;Number.isInteger(x)); let d=''; if(ao&&isInt)d=اعداد فرد بین ${min} تا ${max}; else if(ae&&isInt)d=اعداد زوج بین ${min} تا ${max}; else if(ap&&isInt)d=اعداد اول بین ${min} تا ${max}; else if(fr&&isInt&&min&gt;=0)d=min&gt;=1?اعداد طبیعی بین ${min} تا ${max}:اعداد حسابی بین ${min} تا ${max}; else if(fr&&isInt&&min&lt;0)d=اعداد صحیح بین ${min} تا ${max}; else d=مجموعه‌ای شامل ${e.join('، ')}; document.getElementById('convertResult').innerHTML=<p&gt;&lt;strong&gt;اصلی:&lt;/strong&gt;&lt;/p&gt;&lt;div class="conversion-box"&gt;${formatSet(e)}</div><div class="conversion-arrow">⬇️</div><p><strong>کلامی:</strong></p><div class="conversion-box">${d}&lt;/div>;document.getElementById('convertResult').style.display='block'; }
function convertVerbalToSymbolic() { const i=document.getElementById('convertInput').value.trim(); if(!i){showMessage('لطفاً توصیف را وارد کنید','error');return;} try{const result=parseVerbalDescription(i); const e=result.elements; const ne=e.filter(x=>typeof x==='number'); if(ne.length===0){document.getElementById('convertResult').innerHTML=<p&gt;&lt;strong&gt;کلامی:&lt;/strong&gt;&lt;/p&gt;&lt;div class="conversion-box"&gt;${i}</div><div class="conversion-arrow">⬇️</div><p><strong>نمادین:</strong></p><div class="conversion-box">{ ${e.join(', ')} }&lt;/div>;document.getElementById('convertResult').style.display='block';return;} const min=Math.min(...ne),max=Math.max(...ne),l=i.toLowerCase(); let us='ℤ'; if(l.includes('طبیعی'))us='ℕ'; else if(l.includes('حسابی'))us='𝕎'; else if(l.includes('صحیح'))us='ℤ'; let ex=''; if(l.includes('فرد'))ex={ x | x ∈ ${us}, ${min} ≤ x ≤ ${max}, x فرد }; else if(l.includes('زوج'))ex={ x | x ∈ ${us}, ${min} ≤ x ≤ ${max}, x زوج }; else if(l.includes('اول'))ex={ x | x ∈ ${us}, x اول, ${min} ≤ x ≤ ${max} }; else if(result.infinityType === 'left') ex={ x | x ∈ ${us}, x &lt; ${result.limit} }; else if(result.infinityType === 'right') ex={ x | x ∈ ${us}, x &gt; ${result.limit} }; else ex={ x | x ∈ ${us}, ${min} ≤ x ≤ ${max} }; document.getElementById('convertResult').innerHTML=<p&gt;&lt;strong&gt;کلامی:&lt;/strong&gt;&lt;/p&gt;&lt;div class="conversion-box"&gt;${i}</div><div class="conversion-arrow">⬇️</div><p><strong>نمادین:</strong></p><div class="conversion-box">${ex}&lt;/div&gt;&lt;p style="margin-top:10px;"&gt;&lt;strong&gt;اعضا:&lt;/strong&gt; ${formatSet(e)}</p>;document.getElementById('convertResult').style.display='block';}catch(err){showMessage(❌ ${err.message},'error');} }
function convertSymbolicToVerbal() { const i=document.getElementById('convertInput').value.trim(); if(!i){showMessage('لطفاً عبارت را وارد کنید','error');return;} try{const e=parseSymbolicExpression(i),ne=e.filter(x=>typeof x==='number'); if(ne.length===0){document.getElementById('convertResult').innerHTML=<p&gt;&lt;strong&gt;نمادین:&lt;/strong&gt;&lt;/p&gt;&lt;div class="conversion-box"&gt;${i}</div><div class="conversion-arrow">⬇️</div><p><strong>کلامی:</strong></p><div class="conversion-box">مجموعه‌ای شامل: ${e.join('، ')}&lt;/div>;document.getElementById('convertResult').style.display='block';return;} const min=Math.min(...ne),max=Math.max(...ne),ao=ne.every(x=>Math.abs(x%2)===1),ae=ne.every(x=>x%2===0),ap=ne.every(x=>isPrime(x))&&min>=2,fr=ne.length===(max-min+1),isInt=ne.every(x=>Number.isInteger(x)),l=i.toLowerCase(); let d=''; if((l.includes('فرد')||ao)&&isInt)d=اعداد فرد بین ${min} تا ${max}; else if((l.includes('زوج')||ae)&&isInt)d=اعداد زوج بین ${min} تا ${max}; else if((l.includes('اول')||ap)&&isInt)d=اعداد اول بین ${min} تا ${max}; else if(fr&&isInt){if(l.includes('ℕ')||min>=1)d=اعداد طبیعی بین ${min} تا ${max}; else if(l.includes('𝕎')||min>=0)d=اعداد حسابی بین ${min} تا ${max}; else if(l.includes('ℤ')||min<0)d=اعداد صحیح بین ${min} تا ${max}; else d=اعداد بین ${min} تا ${max};} else d=مجموعه‌ای شامل ${ne.join('، ')}; document.getElementById('convertResult').innerHTML=<p><strong>نمادین:</strong></p><div class="conversion-box">${i}&lt;/div&gt;&lt;div class="conversion-arrow"&gt;⬇️&lt;/div&gt;&lt;p&gt;&lt;strong&gt;کلامی:&lt;/strong&gt;&lt;/p&gt;&lt;div class="conversion-box"&gt;${d}</div><p style="margin-top:10px;"><strong>اعضا:</strong> ${formatSet(e)}&lt;/p>;document.getElementById('convertResult').style.display='block';}catch(err){showMessage(❌ ${err.message}`,'error');} }

function showConversionPage(t) {
const titles={'normalToSymbolic':'تبدیل عادی به نمادین','normalToVerbal':'تبدیل عادی به کلامی','verbalToSymbolic':'تبدیل کلامی به نمادین','symbolicToVerbal':'تبدیل نمادین به کلامی'};
const ph={'normalToSymbolic':'1,3,5,7,9','normalToVerbal':'1,3,5,7,9','verbalToSymbolic':'اعداد فرد بین ۱ تا ۱۰','symbolicToVerbal':'{ x | x ∈ ℕ, x ≤ 10 }'};
document.getElementById("step").innerHTML=<div class="step-container"&gt;&lt;h3&gt;🔄${titles[t]}</h3><div class="form-group"><label class="form-label">ورودی:</label><input type="text" id="convertInput" class="form-input" placeholder="${ph[t]}"&gt;&lt;/div&gt;&lt;div class="examples"&gt;&lt;strong&gt;📝 نمونه‌ها:&lt;/strong&gt;&lt;div class="example-buttons"&gt;&lt;button onclick="fillConvertExample('1,3,5,7,9')" class="btn-example"&gt;1,3,5,7,9&lt;/button&gt;&lt;button onclick="fillConvertExample('-2,-1,0,1,2')" class="btn-example"&gt;-2,-1,0,1,2&lt;/button&gt;&lt;button onclick="fillConvertExample('اعداد فرد بین ۱ تا ۱۰')" class="btn-example"&gt;اعداد فرد ۱ تا ۱۰&lt;/button&gt;&lt;button onclick="fillConvertExample('{ x | x ∈ ℤ, -4 &lt; x &lt; 5 }')" class="btn-example"&gt;{x|x∈ℤ,-4&lt;x&lt;5}&lt;/button&gt;&lt;/div&gt;&lt;/div&gt;&lt;div class="button-group"&gt;&lt;button id="convertActionBtn" class="btn btn-success"&gt;🔄 تبدیل کن&lt;/button&gt;&lt;button onclick="addNewSet()" class="btn btn-secondary"&gt;🔙 بازگشت&lt;/button&gt;&lt;/div&gt;&lt;div id="convertResult" class="conversion-result" style="display:none;"&gt;&lt;/div&gt;&lt;/div>;
setTimeout(()=>{const btn=document.getElementById('convertActionBtn'); if(btn){if(t==='normalToSymbolic')btn.setAttribute('onclick','convertNormalToSymbolic()');else if(t==='normalToVerbal')btn.setAttribute('onclick','convertNormalToVerbal()');else if(t==='verbalToSymbolic')btn.setAttribute('onclick','convertVerbalToSymbolic()');else if(t==='symbolicToVerbal')btn.setAttribute('onclick','convertSymbolicToVerbal()');}},50);
}
function fillConvertExample(e) { const i=document.getElementById('convertInput'); if(i)i.value=e; }

function showUniversalSetOperations() { document.getElementById("step").innerHTML=<div class="step-container"&gt;&lt;h3&gt;🌍🧮 عملیات روی مجموعه‌های جهانی&lt;/h3&gt;&lt;p class="infinite-warning"&gt;⚠️ توجه: همه مجموعه‌های جهانی نامتناهی هستند.&lt;/p&gt;&lt;div class="universal-operation-item"&gt;&lt;div class="form-group"&gt;&lt;label class="form-label"&gt;مجموعه اول:&lt;/label&gt;&lt;select id="universalSetA" class="form-input"&gt;${Object.keys(AppState.universalSets).map(n=><option value="${n}">${n} - ${getSetPersianName(n)}</option>).join('')}&lt;/select&gt;&lt;/div&gt;&lt;div class="form-group"&gt;&lt;label class="form-label"&gt;مجموعه دوم:&lt;/label&gt;&lt;select id="universalSetB" class="form-input"&gt;${Object.keys(AppState.universalSets).map(n=><option value="${n}">${n} - ${getSetPersianName(n)}</option>).join('')}&lt;/select&gt;&lt;/div&gt;&lt;div class="form-group"&gt;&lt;label class="form-label"&gt;نوع عملیات:&lt;/label&gt;&lt;select id="universalOperation" class="form-input"&gt;&lt;option value="union"&gt;∪ اجتماع&lt;/option&gt;&lt;option value="intersection"&gt;∩ اشتراک&lt;/option&gt;&lt;option value="difference"&gt;− تفاضل&lt;/option&gt;&lt;option value="symmetricDifference"&gt;Δ تفاضل متقارن&lt;/option&gt;&lt;/select&gt;&lt;/div&gt;&lt;div class="button-group"&gt;&lt;button onclick="performUniversalSetOperation()" class="btn btn-success"&gt;🔍 انجام عملیات&lt;/button&gt;&lt;/div&gt;&lt;/div&gt;&lt;div id="universalOpResult"&gt;&lt;/div&gt;&lt;div class="button-group"&gt;&lt;button onclick="showUniversalSets()" class="btn btn-secondary"&gt;🔙 بازگشت&lt;/button&gt;&lt;/div&gt;&lt;/div>; }
function performUniversalSetOperation() { const a=document.getElementById('universalSetA').value,b=document.getElementById('universalSetB').value,op=document.getElementById('universalOperation').value; const sA=AppState.universalSets[a],sB=AppState.universalSets[b]; if(!sA||!sB){showMessage('مجموعه‌ها معتبر نیستند','error');return;} let r=[],sym='',nm=''; switch(op){case'union':r=union(sA,sB);sym='∪';nm='اجتماع';break;case'intersection':r=intersection(sA,sB);sym='∩';nm='اشتراک';break;case'difference':r=difference(sA,sB);sym='−';nm='تفاضل';break;case'symmetricDifference':r=symmetricDifference(sA,sB);sym='Δ';nm='تفاضل متقارن';break;} document.getElementById('universalOpResult').innerHTML=<div class="universal-operation-result"&gt;&lt;h4&gt;✅ نتیجه${nm}</h4><p><strong>عملیات:</strong> {sym} {a}:</strong> {b}:</strong> {r.length} عضو</p>latex
{r.length&gt;0?`<div class="set-content"&gt;

{formatSet(r)}</div>:'&lt;p style="color:#856404;"&gt;⚠️ نتیجه: ∅&lt;/p&gt;'}&lt;/div>; }
function checkUniversalMembership() { document.getElementById("step").innerHTML=<div class="step-container"&gt;&lt;h3&gt;🔍 بررسی عضویت در مجموعه‌های جهانی&lt;/h3&gt;&lt;p class="infinite-warning"&gt;⚠️ توجه: همه مجموعه‌های جهانی نامتناهی هستند.&lt;/p&gt;&lt;div class="form-group"&gt;&lt;label class="form-label"&gt;عدد:&lt;/label&gt;&lt;input type="text" id="universalElement" class="form-input" placeholder="مثال: 5"&gt;&lt;/div&gt;&lt;div class="form-group"&gt;&lt;label class="form-label"&gt;مجموعه:&lt;/label&gt;&lt;select id="universalTargetSet" class="form-input"&gt;${Object.keys(AppState.universalSets).map(n=><option value="${n}">{getSetPersianName(n)}</option>).join('')}&lt;/select&gt;&lt;/div&gt;&lt;div class="button-group"&gt;&lt;button onclick="performUniversalMembership()" class="btn btn-success"&gt;🔍 بررسی کن&lt;/button&gt;&lt;button onclick="showUniversalSets()" class="btn btn-secondary"&gt;🔙 بازگشت&lt;/button&gt;&lt;/div&gt;&lt;div id="universalMembershipResult"&gt;&lt;/div&gt;&lt;/div>; }
function quickUniversalMembership(e,s) { document.getElementById('universalElement').value=e; document.getElementById('universalTargetSet').value=s; performUniversalMembership(); }
function performUniversalMembership() { const ei=document.getElementById('universalElement').value.trim(),sn=document.getElementById('universalTargetSet').value; if(!ei){showMessage('لطفاً یک عدد وارد کنید','error');return;} const num=Number(ei); if(isNaN(num)){showMessage('لطفاً یک عدد معتبر وارد کنید','error');return;} const isMember=isInUniversalSet(num,sn),sym=isMember?'∈':'∉',pn=getSetPersianName(sn); let reason=''; switch(sn){case'ℕ':reason=Number.isInteger(num)&&num>=1?'✅ عددی صحیح و ≥ ۱ است.':'❌ عدد طبیعی باید صحیح و ≥ ۱ باشد.';break;case'𝕎':reason=Number.isInteger(num)&&num>=0?'✅ عددی صحیح و ≥ ۰ است.':'❌ عدد حسابی باید صحیح و ≥ ۰ باشد.';break;case'ℤ':reason=Number.isInteger(num)?'✅ عددی صحیح است.':'❌ عدد صحیح باید بدون اعشار باشد.';break;case'ℚ':reason=isFinite(num)?'✅ عددی متناهی است.':'❌ عدد گویا باید متناهی باشد.';break;case'ℝ':reason=isFinite(num)?'✅ عددی حقیقی و متناهی است.':'❌ عدد حقیقی باید متناهی باشد.';break;case'ℚ′':reason=!Number.isInteger(num)&&isFinite(num)?'✅ عددی گنگ و حقیقی است.':'❌ عدد گنگ باید غیرصحیح باشد.';break;} document.getElementById('universalMembershipResult').innerHTML=<div class="universal-operation-result"&gt;&lt;h4&gt;${isMember?'✅ عضو مجموعه است':'❌ عضو مجموعه نیست'}</h4><p><strong>عدد:</strong> ${num}&lt;/p&gt;&lt;p&gt;&lt;strong&gt;مجموعه:&lt;/strong&gt; ${sn} (${pn})&lt;/p&gt;&lt;p&gt;&lt;strong&gt;نتیجه:&lt;/strong&gt; ${num} ${sym} ${sn}</p><p style="margin-top:10px;padding:10px;background:#f8f9fa;border-radius:8px;"><strong>توضیح:</strong> ${reason}&lt;/p&gt;&lt;/div>; }
function checkUniversalSubset() { document.getElementById("step").innerHTML=<div class="step-container"&gt;&lt;h3&gt;📊 بررسی زیرمجموعه بودن مجموعه‌های جهانی&lt;/h3&gt;&lt;p class="infinite-warning"&gt;⚠️ توجه: رابطه زیرمجموعه‌ای با منطق ریاضی بررسی می‌شود.&lt;/p&gt;&lt;div class="form-group"&gt;&lt;label class="form-label"&gt;مجموعه اول:&lt;/label&gt;&lt;select id="universalSubsetA" class="form-input"&gt;${Object.keys(AppState.universalSets).map(n=><option value="${n}">{getSetPersianName(n)}</option>).join('')}&lt;/select&gt;&lt;/div&gt;&lt;div class="form-group"&gt;&lt;label class="form-label"&gt;مجموعه دوم:&lt;/label&gt;&lt;select id="universalSubsetB" class="form-input"&gt;${Object.keys(AppState.universalSets).map(n=><option value="${n}">{getSetPersianName(n)}</option>).join('')}&lt;/select&gt;&lt;/div&gt;&lt;div class="button-group"&gt;&lt;button onclick="performUniversalSubset()" class="btn btn-success"&gt;🔍 بررسی کن&lt;/button&gt;&lt;button onclick="showUniversalSets()" class="btn btn-secondary"&gt;🔙 بازگشت&lt;/button&gt;&lt;/div&gt;&lt;div id="universalSubsetResult"&gt;&lt;/div&gt;&lt;/div>; }
function quickUniversalSubset(a,b) { document.getElementById('universalSubsetA').value=a; document.getElementById('universalSubsetB').value=b; performUniversalSubset(); }
function performUniversalSubset() { const a=document.getElementById('universalSubsetA').value,b=document.getElementById('universalSubsetB').value; const isSub=isSubsetOfUniversal(a,b),pA=getSetPersianName(a),pB=getSetPersianName(b); let rel='',sym='',reason=''; if(a===b){rel='برابر هستند';sym='=';reason=${a} و ${b} یک مجموعه هستند.;} else if(isSub){rel='زیرمجموعه است';sym='⊂';reason=getSubsetReason(a,b);} else{rel='زیرمجموعه نیست';sym='⊄';reason=getNotSubsetReason(a,b);} document.getElementById('universalSubsetResult').innerHTML=<div class="universal-operation-result"&gt;&lt;h4&gt;${isSub?'✅ زیرمجموعه است':'❌ زیرمجموعه نیست'}</h4><p><strong>${a} (${pA})</strong></p><p><strong>${b} (${pB})</strong></p><p><strong>رابطه:</strong> ${a} ${sym} ${b}&lt;/p&gt;&lt;p&gt;&lt;strong&gt;توضیح:&lt;/strong&gt; ${rel}</p><p style="margin-top:10px;padding:10px;background:#f8f9fa;border-radius:8px;">${reason}&lt;/p&gt;&lt;/div>; }

function goToMainMenu() {
showMainMenu();
}

function showMainMenu() {
const se=document.getElementById("step");
if(!se)return;
se.innerHTML=<div class="step-container"&gt;&lt;h3&gt;منوی اصلی آزمایشگاه مجموعه‌ها&lt;/h3&gt;&lt;p&gt;تعداد مجموعه‌های موجود: &lt;strong&gt;${AppState.sets.size}</strong></p><p>لطفاً عملیات مورد نظر را انتخاب کنید:</p><div class="operations-grid"><button onclick="addNewSet()" class="btn-operation">➕ ایجاد مجموعه جدید</button><button onclick="showAllSets()" class="btn-operation">📋 نمایش همه مجموعه‌ها</button><button onclick="showSetOperations()" class="btn-operation">🧮 عملیات روی مجموعه‌ها</button><button onclick="checkMembership()" class="btn-operation">🔍 بررسی عضویت</button><button onclick="checkSubsets()" class="btn-operation">📊 بررسی زیرمجموعه‌ها</button><button onclick="showUniversalSets()" class="btn-operation">🌍 مجموعه‌های جهانی</button><button onclick="showVisualizations()" class="btn-operation">📈 نمایش گرافیکی</button></div><div class="quick-actions"><button onclick="quickCreateSet('اعداد فرد ۱ تا ۹',[1,3,5,7,9])" class="btn btn-info">اعداد فرد ۱-۹</button><button onclick="quickCreateSet('اعداد زوج ۲ تا ۱۰',[2,4,6,8,10])" class="btn btn-info">اعداد زوج ۲-۱۰</button><button onclick="quickCreateSet('اعداد -۲ تا ۲',[-2,-1,0,1,2])" class="btn btn-info">اعداد -۲ تا ۲</button><button onclick="quickCreateSet('اعداد اول کوچک',[2,3,5,7,11])" class="btn btn-info">اعداد اول کوچک</button></div></div>`;
}

function showVisualizations() { if(AppState.sets.size===0){showMessage('برای نمایش گرافیکی حداقل به یک مجموعه نیاز دارید','warning');return;} document.getElementById("step").innerHTML=<div class="step-container"&gt;&lt;h3&gt;📊 نمایش گرافیکی مجموعه‌ها&lt;/h3&gt;&lt;p&gt;تعداد: &lt;strong&gt;${AppState.sets.size}</strong></p><div class="visualization-options"><div class="viz-option" onclick="showVennDiagram()"><div class="viz-icon">🔵</div><div class="viz-title">نمودار ون</div><div class="viz-desc">نمایش روابط بین ۲ یا ۳ مجموعه</div></div><div class="viz-option" onclick="showNumberLine()"><div class="viz-icon">📏</div><div class="viz-title">محور اعداد</div><div class="viz-desc">نمایش مجموعه‌های عددی روی محور</div></div><div class="viz-option" onclick="showCardinalityChart()"><div class="viz-icon">📈</div><div class="viz-title">نمودار اندازه‌ها</div><div class="viz-desc">مقایسه تعداد اعضای مجموعه‌ها</div></div></div><div class="button-group"><button onclick="showMainMenu()" class="btn btn-secondary">🔙 بازگشت به منوی اصلی</button></div></div>`; }

function showVennDiagram() {
if(AppState.sets.size<2){
showMessage('برای نمایش نمودار ون حداقل به ۲ مجموعه نیاز دارید','warning');
return;
}
const setNames=Array.from(AppState.sets.keys()).slice(0,2);
const setA=AppState.sets.get(setNames[0]),setB=AppState.sets.get(setNames[1]);
const onlyA=difference(setA.elements,setB.elements);
const onlyB=difference(setB.elements,setA.elements);
const common=intersection(setA.elements,setB.elements);

document.getElementById("step").innerHTML=&lt;div class="step-container"&gt; &lt;h3&gt;🔵 نمودار ون تعاملی&lt;/h3&gt; &lt;div class="venn-diagram"&gt; &lt;div class="venn-container"&gt; &lt;div class="venn-wrapper-A"&gt; &lt;div class="venn-circle-wrapper"&gt; &lt;div class="venn-circle setA"&gt;&lt;/div&gt; &lt;/div&gt; &lt;div class="venn-label-circle" style="margin-top:10px;"&gt;${setNames[0]}</div>
</div>
<div class="venn-wrapper-B">
<div class="venn-circle-wrapper">
<div class="venn-circle setB"></div>
</div>
<div class="venn-label-circle" style="margin-top:10px;">${setNames[1]}&lt;/div&gt; &lt;/div&gt; &lt;/div&gt; &lt;div class="venn-elements"&gt; &lt;h4&gt;📊 عناصر مناطق:&lt;/h4&gt; &lt;p class="venn-onlyA"&gt;&lt;strong&gt;فقط ${setNames[0]}:</strong> ${formatSet(onlyA)}&lt;/p&gt; &lt;p class="venn-onlyB"&gt;&lt;strong&gt;فقط ${setNames[1]}:</strong> ${formatSet(onlyB)}&lt;/p&gt; &lt;p class="venn-common"&gt;&lt;strong&gt;${setNames[0]} ∩ ${setNames[1]}:&lt;/strong&gt; ${formatSet(common)}</p>
</div>
<div style="margin-top:15px; display:flex; gap:20px; justify-content:center; font-size:0.9rem;">
<span>🔵 ${setNames[0]}&lt;/span&gt; &lt;span&gt;🟢 ${setNames[1]}</span>
<span>🟡 اشتراک</span>
</div>
</div>
<div class="button-group">
<button onclick="showVisualizations()" class="btn btn-secondary">🔙 بازگشت به منوی اصلی</button>
</div>
</div>
`;
}

function showNumberLine() { if(AppState.sets.size===0){showMessage('ابتدا باید مجموعه‌ای ایجاد کنید','warning');return;} const sn=Array.from(AppState.sets.keys())[0],sd=AppState.sets.get(sn); const nums=sd.elements.filter(x=>typeof x==='number'&&!isNaN(x)); if(nums.length===0){showMessage('این مجموعه شامل اعداد نیست','warning');return;} const min=Math.min(...nums),max=Math.max(...nums),range=(max-min)||1; let marks='',numbers_html='',points=''; const start=Math.floor(min),end=Math.ceil(max); for(let i=start;i<=end;i++){const pos=((i-min)/range)*100;if(pos>=0&&pos<=100){marks+=<div class="line-mark" style="left:${pos}%;"></div>;numbers_html+=<div class="line-number" style="left:{i}</div>;}} nums.forEach(x=&gt;{const pos=((x-min)/range)*100;points+=<div class="set-point" style="left:{sn}</h3><div class="number-line"><div class="line-container" style="min-width:500px;"><div class="line"></div>{numbers_html}{formatSet(nums)}</p><p><strong>دامنه:</strong> از {max}</p><p><strong>تعداد اعضا:</strong> latex
{nums.length}&lt;/p&gt;&lt;/div&gt;&lt;div class="button-group"&gt;&lt;button onclick="showVisualizations()" class="btn btn-secondary"&gt;🔙 بازگشت به منوی اصلی&lt;/button&gt;&lt;/div&gt;&lt;/div>`; } function showCardinalityChart() { if(AppState.sets.size===0){showMessage('ابتدا باید مجموعه‌ای ایجاد کنید','warning');return;} const swe=Array.from(AppState.sets.entries()).filter(([,d])=&gt;d.elements&&d.elements.length&gt;0); if(swe.length===0){showMessage('هیچ مجموعه‌ای با عضو وجود ندارد','warning');return;} const mc=Math.max(...swe.map(([,d])=&gt;d.elements.length)); let bars=''; swe.forEach(([n,d])=&gt;{const h=mc&gt;0?(d.elements.length/mc)*100:0;bars+=`<div class="chart-bar" style="height:

{h}%;"><div class="chart-value">{n.length>8?n.substring(0,6)+'..':n}</div></div>;}); document.getElementById("step").innerHTML=<div class="step-container"><h3>📈 نمودار اندازه مجموعه‌ها</h3><div class="cardinality-chart"><div class="chart-container">{mc} عضو</p><div class="button-group"><button onclick="showVisualizations()" class="btn btn-secondary">🔙 بازگشت به منوی اصلی</button></div></div>`; }

function showAllSets() {
if(AppState.sets.size===0){
document.getElementById("step").innerHTML=<div class="step-container"&gt;&lt;h3&gt;مجموعه‌های موجود&lt;/h3&gt;&lt;p&gt;هنوز هیچ مجموعه‌ای ایجاد نشده است.&lt;/p&gt;&lt;div class="quick-actions"&gt;&lt;button onclick="quickCreateSet('اعداد فرد ۱ تا ۹',[1,3,5,7,9])" class="btn btn-info"&gt;اعداد فرد ۱-۹&lt;/button&gt;&lt;button onclick="quickCreateSet('اعداد زوج ۲ تا ۱۰',[2,4,6,8,10])" class="btn btn-info"&gt;اعداد زوج ۲-۱۰&lt;/button&gt;&lt;button onclick="quickCreateSet('اعداد -۲ تا ۲',[-2,-1,0,1,2])" class="btn btn-info"&gt;اعداد -۲ تا ۲&lt;/button&gt;&lt;/div&gt;&lt;div class="button-group"&gt;&lt;button onclick="addNewSet()" class="btn btn-primary"&gt;➕ ایجاد مجموعه جدید&lt;/button&gt;&lt;button onclick="showMainMenu()" class="btn btn-secondary"&gt;🔙 بازگشت به منوی اصلی&lt;/button&gt;&lt;/div&gt;&lt;/div>;
return;
}
let h='<div class="step-container"><h3>مجموعه‌های موجود</h3>';
h+=<p&gt;تعداد مجموعه‌ها: &lt;strong&gt;${AppState.sets.size}</strong></p>; AppState.sets.forEach((d,n)=&gt;{const e=d.elements||[]; let c=''; let infType = d.infinityType || 'none'; if(d.type==='symbolic'){const dis=d.isInfinite?formatInfiniteSet(e, infType)+'&lt;br&gt;&lt;small style="color:#856404;"&gt;⚠️ مجموعه نامتناهی است - نمی‌توان تمام اعضا را نوشت&lt;/small&gt;':formatSet(e);c=<div class="set-expression">${d.expression}&lt;/div&gt;&lt;div class="set-content"&gt;مقادیر: ${dis}</div>;} else if(d.type==='verbal'){const dis = (infType !== 'none') ? formatInfiniteSet(e, infType) : formatSet(e); c=<div class="set-description">${d.description}&lt;/div&gt;&lt;div class="set-content"&gt;${dis}</div>;} else c=<div class="set-content">${formatSet(e)}&lt;/div>; h+=<div class="set-item"&gt;&lt;div class="set-name"&gt;${n} <small>(${getTypeName(d.type)})&lt;/small&gt;&lt;/div&gt;${c}<div class="set-actions"><button onclick="editSet('${n}')" class="btn btn-info"&gt;✏️ ویرایش&lt;/button&gt;&lt;button onclick="deleteSet('${n}')" class="btn btn-danger">🗑️ حذف</button><button onclick="showSetDetails('${n}')" class="btn btn-secondary"&gt;📊 جزئیات&lt;/button&gt;&lt;/div&gt;&lt;/div>;});
h+='<div class="button-group"><button onclick="addNewSet()" class="btn btn-success">➕ مجموعه جدید</button><button onclick="showMainMenu()" class="btn btn-primary">🏠 منوی اصلی</button></div></div>';
document.getElementById("step").innerHTML=h;
}

function addNewSet() { document.getElementById("step").innerHTML=<div class="step-container"&gt;&lt;h3&gt;ایجاد مجموعه جدید&lt;/h3&gt;&lt;p&gt;تعداد مجموعه‌های موجود: &lt;strong&gt;${AppState.sets.size}</strong></p><div class="keyboard-hint" style="background: linear-gradient(135deg, #4c8bff, #667eea); color: white; padding: 15px 20px; border-radius: 12px; margin: 15px 0; display: flex; align-items: center; gap: 12px; font-weight: 600; border-right: 4px solid #2a5fc4;"><span style="font-size: 1.8rem;">⌨️</span><span>برای وارد کردن مجموعه‌های خود از کیبورد هوشمند استفاده کنید. برای باز کردن کیبورد، روی دکمه ⌨️ در پایین صفحه سمت چپ کلیک کنید.</span></div><p>لطفاً نوع ورودی مجموعه را انتخاب کنید:</p><div class="input-type-selector"><button onclick="showSymbolicInput()" class="btn-type"><strong>روش نمادین</strong><br><small>مثال: { x | x ∈ ℕ , 3 ≤ x ≤ 8 }</small></button><button onclick="showVerbalInput()" class="btn-type"><strong>حالت کلامی</strong><br><small>مثال: اعداد فرد بین ۱ تا ۱۰</small></button><button onclick="showNormalInput()" class="btn-type"><strong>حالت مستقیم</strong><br><small>مثال: 1,2,3,4,5</small></button></div><h4 style="margin-top:30px;color:#6f42c1;">🔄 تبدیل فرمت‌ها:</h4><div class="input-type-selector"><button onclick="showConversionPage('normalToSymbolic')" class="btn-convert"><strong>عادی → نمادین</strong></button><button onclick="showConversionPage('normalToVerbal')" class="btn-convert"><strong>عادی → کلامی</strong></button><button onclick="showConversionPage('verbalToSymbolic')" class="btn-convert"><strong>کلامی → نمادین</strong></button><button onclick="showConversionPage('symbolicToVerbal')" class="btn-convert"><strong>نمادین → کلامی</strong></button></div><div class="button-group"><button onclick="showMainMenu()" class="btn btn-secondary">🔙 بازگشت به منوی اصلی</button></div></div>`; }

function showSymbolicInput() { document.getElementById("step").innerHTML=<div class="step-container"&gt;&lt;h3&gt;ایجاد مجموعه با روش نمادین&lt;/h3&gt;&lt;p&gt;عبارت نمادین مجموعه را وارد کنید:&lt;/p&gt;&lt;div class="form-group"&gt;&lt;label class="form-label"&gt;نام مجموعه:&lt;/label&gt;&lt;input type="text" id="setName" class="form-input" placeholder="مثال: مجموعه A"&gt;&lt;/div&gt;&lt;div class="form-group"&gt;&lt;label class="form-label"&gt;عبارت نمادین:&lt;/label&gt;&lt;input type="text" id="symbolicExpression" class="form-input" style="direction: ltr; text-align: left; font-family: 'Courier New', monospace;" placeholder="مثال: { x | x ∈ ℤ , 2 &lt; x &lt; 20 } یا {1,2,3,4,5}"&gt;&lt;small style="color:#666;display:block;margin-top:5px;"&gt;💡 از کیبورد ریاضی (⌨️) برای تایپ نمادها استفاده کنید&lt;/small&gt;&lt;/div&gt;&lt;div class="examples"&gt;&lt;strong&gt;📝 نمونه‌های آماده (کلیک کنید):&lt;/strong&gt;&lt;div class="example-buttons"&gt;&lt;button onclick="fillSymbolicExample('{ x | x ∈ ℤ , 2 &lt; x &lt; 20 }')" class="btn-example"&gt;{ x | x ∈ ℤ , 2 &lt; x &lt; 20 }&lt;/button&gt;&lt;button onclick="fillSymbolicExample('{1,2,3,4,5}')" class="btn-example"&gt;{1,2,3,4,5}&lt;/button&gt;&lt;button onclick="fillSymbolicExample('{ x | x ∈ ℕ , x ≤ 10 }')" class="btn-example"&gt;{ x | x ∈ ℕ , x ≤ 10 }&lt;/button&gt;&lt;/div&gt;&lt;/div&gt;&lt;div class="quick-actions"&gt;&lt;button onclick="testSymbolicParser()" class="btn btn-warning"&gt;🧪 تست تجزیه‌کننده&lt;/button&gt;&lt;button onclick="showLivePreview()" class="btn btn-info"&gt;👁️ پیش‌نمایش زنده&lt;/button&gt;&lt;/div&gt;&lt;div id="previewContainer" style="display:none;"&gt;&lt;div class="set-details"&gt;&lt;h4&gt;👁️ پیش‌نمایش:&lt;/h4&gt;&lt;div id="livePreview"&gt;&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;div class="button-group"&gt;&lt;button onclick="createSymbolicSet()" class="btn btn-success"&gt;✅ ایجاد مجموعه&lt;/button&gt;&lt;button onclick="addNewSet()" class="btn btn-secondary"&gt;🔙 بازگشت به منوی اصلی&lt;/button&gt;&lt;/div&gt;&lt;/div>; const ei=document.getElementById('symbolicExpression');ei.addEventListener('input',debounce(showLivePreview,500)); }
function showLivePreview() { const e=document.getElementById('symbolicExpression').value.trim(),pc=document.getElementById('previewContainer'),lp=document.getElementById('livePreview'); if(!e){pc.style.display='none';return;} try{const el=parseSymbolicExpression(e);const isInf=hasUniversalSet(e)&&isOneSidedCondition(e);if(isInf){const cd=detectConditionDirection(e);const sn=getUniversalSetName(e);let displayEl=el;let infType = 'none'; if(cd.direction === '<' || cd.direction === '<=') infType = 'left'; else if(cd.direction === '>' || cd.direction === '>=') infType = 'right'; if(cd.threshold!==null&&sn&&(sn==='ℤ'||sn==='ℕ'||sn==='𝕎')){const generated=generateInfiniteSample(sn,cd.direction,cd.threshold);if(generated.length>0)displayEl=generated;} lp.innerHTML=<p&gt;&lt;strong&gt;عناصر (نمونه):&lt;/strong&gt;${formatInfiniteSet(displayEl, infType)}</p><p style="color:#856404;background:#fff3cd;padding:10px;border-radius:8px;"><strong>⚠️ مجموعه نامتناهی است</strong> - نمی‌توان تمام اعضا را نوشت.</p>;}else{lp.innerHTML=<p><strong>عناصر:</strong> {el.length}</p><p><strong>نمایش:</strong> [latex
{el.join(', ')}]&lt;/p>`;}pc.style.display='block';}catch(err){lp.innerHTML=`<p style="color:var(--danger-color);"&gt;

{err.message}</p>;pc.style.display='block';} } function debounce(f,w){let t;return function(...a){clearTimeout(t);t=setTimeout(()=&gt;f(...a),w);};} function testSymbolicParser(){const e=document.getElementById('symbolicExpression').value.trim();if(!e){showMessage('عبارت را وارد کنید','warning');return;}try{const el=parseSymbolicExpression(e);const isInf=hasUniversalSet(e)&&isOneSidedCondition(e);if(isInf){const cd=detectConditionDirection(e);const sn=getUniversalSetName(e);let displayEl=el;let infType = 'none'; if(cd.direction === '&lt;' || cd.direction === '&lt;=') infType = 'left'; else if(cd.direction === '&gt;' || cd.direction === '&gt;=') infType = 'right'; if(cd.threshold!==null&&sn&&(sn==='ℤ'||sn==='ℕ'||sn==='𝕎')){const generated=generateInfiniteSample(sn,cd.direction,cd.threshold);if(generated.length&gt;0)displayEl=generated;} showMessage(⚠️ مجموعه نامتناهی - نمونه: latex
{formatInfiniteSet(displayEl, infType)}`,'warning',6000);}else{showMessage(`✅ 

{formatSet(el)},'success',5000);}}catch(err){showMessage(❌ latex
{err.message}`,'error',5000);}} function createSymbolicSet(){const n=document.getElementById('setName').value.trim(),e=document.getElementById('symbolicExpression').value.trim();if(!n||!e){showMessage('فیلدها را پر کنید','error');return;}if(AppState.sets.has(n)){showMessage(`"

{n}" تکراری,'warning');return;}try{let el=parseSymbolicExpression(e);const isInf=hasUniversalSet(e)&&isOneSidedCondition(e);let infType = 'none'; if(isInf){const cd=detectConditionDirection(e);const sn=getUniversalSetName(e); if(cd.direction === '&lt;' || cd.direction === '&lt;=') infType = 'left'; else if(cd.direction === '&gt;' || cd.direction === '&gt;=') infType = 'right'; if(cd.threshold!==null&&sn&&(sn==='ℤ'||sn==='ℕ'||sn==='𝕎')){const generated=generateInfiniteSample(sn,cd.direction,cd.threshold);if(generated.length&gt;0)el=generated;}} AppState.sets.set(n,{type:'symbolic',elements:el,expression:e,isInfinite:isInf,infinityType:infType,createdAt:new Date().toISOString()});HistoryManager.pushState(HistoryManager.getCurrentStateForHistory());StorageManager.saveState();updateStats();if(isInf){showMessage(✅ "{formatInfiniteSet(el, infType)},'warning',6000);}else{showMessage(✅ "{formatSet(el)},'success');}showAllSets();}catch(err){showMessage(❌ ${err.message},'error');}}

function showVerbalInput(){document.getElementById("step").innerHTML=<div class="step-container"&gt;&lt;h3&gt;ایجاد مجموعه با توصیف کلامی&lt;/h3&gt;&lt;p&gt;توصیف مجموعه را به زبان فارسی وارد کنید:&lt;/p&gt;&lt;div class="form-group"&gt;&lt;label class="form-label"&gt;نام:&lt;/label&gt;&lt;input type="text" id="setName" class="form-input" placeholder="اعداد فرد"&gt;&lt;/div&gt;&lt;div class="form-group"&gt;&lt;label class="form-label"&gt;توصیف:&lt;/label&gt;&lt;input type="text" id="verbalDescription" class="form-input" placeholder="اعداد فرد بین ۱ تا ۱۰"&gt;&lt;/div&gt;&lt;div class="examples"&gt;&lt;strong&gt;📝 نمونه‌ها:&lt;/strong&gt;&lt;div class="example-buttons"&gt;&lt;button onclick="fillVerbalExample('اعداد فرد بین ۱ تا ۹')" class="btn-example"&gt;اعداد فرد ۱ تا ۹&lt;/button&gt;&lt;button onclick="fillVerbalExample('اعداد زوج بین ۲ تا ۱۰')" class="btn-example"&gt;اعداد زوج ۲ تا ۱۰&lt;/button&gt;&lt;button onclick="fillVerbalExample('اعداد اول کوچکتر از ۱۵')" class="btn-example"&gt;اعداد اول &lt; ۱۵&lt;/button&gt;&lt;button onclick="fillVerbalExample('اعداد طبیعی کمتر از ۶')" class="btn-example"&gt;اعداد طبیعی کمتر از ۶&lt;/button&gt;&lt;button onclick="fillVerbalExample('اعداد صحیح کمتر از ۴')" class="btn-example"&gt;اعداد صحیح کمتر از ۴&lt;/button&gt;&lt;button onclick="fillVerbalExample('اعداد صحیح بزرگتر از -۳')" class="btn-example"&gt;اعداد صحیح بزرگتر از -۳&lt;/button&gt;&lt;button onclick="fillVerbalExample('اعداد صحیح زوج')" class="btn-example"&gt;اعداد صحیح زوج&lt;/button&gt;&lt;/div&gt;&lt;/div&gt;&lt;div class="button-group"&gt;&lt;button onclick="createVerbalSet()" class="btn btn-success"&gt;✅ ایجاد&lt;/button&gt;&lt;button onclick="addNewSet()" class="btn btn-secondary"&gt;🔙 بازگشت به منوی اصلی&lt;/button&gt;&lt;/div&gt;&lt;/div>;}
function createVerbalSet(){const n=document.getElementById('setName').value.trim(),d=document.getElementById('verbalDescription').value.trim();if(!n||!d){showMessage('فیلدها را پر کنید','error');return;}if(AppState.sets.has(n)){showMessage("${n}" تکراری,'warning');return;}try{const result=parseVerbalDescription(d); const el=result.elements; const infType=result.infinityType || 'none'; AppState.sets.set(n,{type:'verbal',elements:el,description:d,infinityType:infType,createdAt:new Date().toISOString()});HistoryManager.pushState(HistoryManager.getCurrentStateForHistory());StorageManager.saveState();updateStats(); let displayMsg =✅ "latex
{n}" ایجاد شد: `; if(infType !== 'none'){ displayMsg += formatInfiniteSet(el, infType); } else { displayMsg += formatSet(el); } showMessage(displayMsg,'success');showAllSets();}catch(err){showMessage(`❌ 

{err.message}`,'error');}}

function showNormalInput(){document.getElementById("step").innerHTML=<div class="step-container"&gt;&lt;h3&gt;ایجاد مجموعه با مقادیر مستقیم&lt;/h3&gt;&lt;p&gt;اعضای مجموعه را وارد کنید:&lt;/p&gt;&lt;div class="form-group"&gt;&lt;label class="form-label"&gt;نام:&lt;/label&gt;&lt;input type="text" id="setName" class="form-input" placeholder="مجموعه نمونه"&gt;&lt;/div&gt;&lt;div class="form-group"&gt;&lt;label class="form-label"&gt;اعضا:&lt;/label&gt;&lt;input type="text" id="setElements" class="form-input" placeholder="1,2,3,4,5"&gt;&lt;/div&gt;&lt;div class="examples"&gt;&lt;strong&gt;📝 نمونه‌ها:&lt;/strong&gt;&lt;div class="example-buttons"&gt;&lt;button onclick="fillNormalExample('1,2,3,4,5')" class="btn-example"&gt;1,2,3,4,5&lt;/button&gt;&lt;button onclick="fillNormalExample('-2,-1,0,1,2')" class="btn-example"&gt;-2,-1,0,1,2&lt;/button&gt;&lt;/div&gt;&lt;/div&gt;&lt;div class="button-group"&gt;&lt;button onclick="createNormalSet()" class="btn btn-success"&gt;✅ ایجاد&lt;/button&gt;&lt;button onclick="addNewSet()" class="btn btn-secondary"&gt;🔙 بازگشت به منوی اصلی&lt;/button&gt;&lt;/div&gt;&lt;/div>;}
function createNormalSet(){const n=document.getElementById('setName').value.trim(),e=document.getElementById('setElements').value.trim();if(!n||!e){showMessage('فیلدها را پر کنید','error');return;}if(AppState.sets.has(n)){showMessage("${n}" تکراری,'warning');return;}const el=parseSet(e);AppState.sets.set(n,{type:'normal',elements:el,infinityType:'none',createdAt:new Date().toISOString()});HistoryManager.pushState(HistoryManager.getCurrentStateForHistory());StorageManager.saveState();updateStats();showMessage(✅ "${n}" ایجاد شد,'success');showAllSets();}

function fillSymbolicExample(e){document.getElementById('symbolicExpression').value=e;showLivePreview();}
function fillVerbalExample(e){document.getElementById('verbalDescription').value=e;}
function fillNormalExample(e){document.getElementById('setElements').value=e;}

function editSet(n){const d=AppState.sets.get(n);if(!d)return;document.getElementById("step").innerHTML=<div class="step-container"&gt;&lt;h3&gt;✏️ ویرایش ${n}</h3><div class="form-group"><label class="form-label">نام جدید:</label><input type="text" id="newSetName" class="form-input" value="${n}"&gt;&lt;/div&gt;&lt;div class="form-group"&gt;&lt;label class="form-label"&gt;اعضا:&lt;/label&gt;&lt;input type="text" id="newSetElements" class="form-input" value="${d.elements.join(', ')}"></div><div class="button-group"><button onclick="updateSet('${n}')" class="btn btn-success"&gt;💾 ذخیره&lt;/button&gt;&lt;button onclick="showAllSets()" class="btn btn-secondary"&gt;🔙&lt;/button&gt;&lt;/div&gt;&lt;/div>;}
function updateSet(o){const nn=document.getElementById('newSetName').value.trim(),ei=document.getElementById('newSetElements').value.trim();if(!nn||!ei){showMessage('فیلدها را پر کنید','error');return;}const e=parseSet(ei);if(nn!==o)AppState.sets.delete(o);AppState.sets.set(nn,{type:'normal',elements:e,infinityType:'none',createdAt:new Date().toISOString()});HistoryManager.pushState(HistoryManager.getCurrentStateForHistory());StorageManager.saveState();updateStats();showMessage(✅ "${nn}" به‌روزرسانی شد,'success');showAllSets();} function deleteSet(n){if(confirm(حذف "${n}"؟)){AppState.sets.delete(n);HistoryManager.pushState(HistoryManager.getCurrentStateForHistory());StorageManager.saveState();updateStats();showMessage(✅ "${n}" حذف شد,'success');showAllSets();}} function showSetDetails(n){const d=AppState.sets.get(n);if(!d)return;let iw='';if(AppState.infiniteSetsInfo&&AppState.infiniteSetsInfo[n])iw=<p style="color:#856404;background:#fff3cd;padding:10px;border-radius:8px;margin:12px 0;">${AppState.infiniteSetsInfo[n]}&lt;/p>;let elDisplay=(d.infinityType && d.infinityType !== 'none') ? formatInfiniteSet(d.elements, d.infinityType)+'<br><small style="color:#856404;">⚠️ مجموعه نامتناهی است - نمی‌توان تمام اعضا را نوشت</small>':formatSet(d.elements);document.getElementById("step").innerHTML=<div class="step-container"&gt;&lt;h3&gt;📊 ${n}</h3><div class="set-details"><p><strong>نوع:</strong> ${getTypeName(d.type)}&lt;/p&gt;&lt;p&gt;&lt;strong&gt;تعداد:&lt;/strong&gt; ${d.elements.length}</p><p><strong>اعضا:</strong> ${elDisplay}&lt;/p&gt;${d.expression?<p&gt;&lt;strong&gt;نمادین:&lt;/strong&gt;${d.expression}</p>:''}${d.description?<p&gt;&lt;strong&gt;توصیف:&lt;/strong&gt;${d.description}</p>:''}${d.operation?<p&gt;&lt;strong&gt;عملیات:&lt;/strong&gt;${d.operation}</p>:''}${iw}<p><strong>زمان:</strong> ${new Date(d.createdAt).toLocaleString('fa-IR')}&lt;/p&gt;&lt;/div&gt;&lt;button onclick="showAllSets()" class="btn btn-secondary"&gt;🔙&lt;/button&gt;&lt;/div>;}

function undoLastAction(){if(HistoryManager.undo()){updateStats();showMessage('عملیات قبلی بازگردانی شد','success');}else showMessage('هیچ عملیاتی برای بازگشت وجود ندارد','warning');}
function clearAllSets(){if(AppState.sets.size===0){showMessage('هیچ مجموعه‌ای نیست','warning');return;}if(confirm(پاک کردن تمام ${AppState.sets.size} مجموعه؟`)){AppState.sets.clear();AppState.nextSetId=1;HistoryManager.clearHistory();StorageManager.saveState();updateStats();showMessage('✅ تمام مجموعه‌ها پاک شدند','success');showMainMenu();}}
function startNew(){AppState.sets.clear();AppState.nextSetId=1;HistoryManager.clearHistory();StorageManager.saveState();updateStats();showMessage('🔄 برنامه از نو شروع شد','info');showMainMenu();}
function debugAppState(){console.log('🐛',{sets:Array.from(AppState.sets.entries()),history:HistoryManager.history});showMessage('دیباگ در کنسول','info',3000);}

function showHelp(){
document.getElementById("step").innerHTML = &lt;div class="step-container"&gt; &lt;h3&gt;📚 راهنمای کامل برنامه&lt;/h3&gt; &lt;div class="help-content"&gt; &lt;div class="help-section"&gt;&lt;h4&gt;🎯 نحوه استفاده:&lt;/h4&gt;&lt;ul&gt;&lt;li&gt;برای ایجاد مجموعه جدید از منوی اصلی استفاده کنید&lt;/li&gt;&lt;li&gt;سه روش برای ایجاد مجموعه دارید: نمادین، کلامی و مستقیم&lt;/li&gt;&lt;li&gt;از دکمه‌های سریع برای ایجاد مجموعه‌های نمونه استفاده کنید&lt;/li&gt;&lt;li&gt;برای عملیات روی مجموعه‌ها حداقل به ۲ مجموعه نیاز دارید&lt;/li&gt;&lt;/ul&gt;&lt;/div&gt; &lt;div class="help-section"&gt;&lt;h4&gt;🔄 تبدیل فرمت‌ها:&lt;/h4&gt;&lt;ul&gt;&lt;li&gt;&lt;strong&gt;عادی → نمادین:&lt;/strong&gt; تبدیل لیست اعداد به فرمت {x | x ∈ ...}&lt;/li&gt;&lt;li&gt;&lt;strong&gt;عادی → کلامی:&lt;/strong&gt; تبدیل لیست اعداد به توصیف فارسی&lt;/li&gt;&lt;li&gt;&lt;strong&gt;کلامی → نمادین:&lt;/strong&gt; تبدیل توصیف فارسی به فرمت نمادین&lt;/li&gt;&lt;li&gt;&lt;strong&gt;نمادین → کلامی:&lt;/strong&gt; تبدیل فرمت نمادین به توصیف فارسی&lt;/li&gt;&lt;/ul&gt;&lt;/div&gt; &lt;div class="help-section"&gt;&lt;h4&gt;🔧 عملیات موجود:&lt;/h4&gt;&lt;ul&gt;&lt;li&gt;&lt;strong&gt;اتحاد (A ∪ B):&lt;/strong&gt; همه عناصر دو مجموعه&lt;/li&gt;&lt;li&gt;&lt;strong&gt;اشتراک (A ∩ B):&lt;/strong&gt; عناصر مشترک دو مجموعه&lt;/li&gt;&lt;li&gt;&lt;strong&gt;تفاضل (A - B):&lt;/strong&gt; عناصر A که در B نیستند&lt;/li&gt;&lt;li&gt;&lt;strong&gt;تفاضل متقارن (A Δ B):&lt;/strong&gt; عناصری که فقط در یکی از مجموعه‌ها هستند&lt;/li&gt;&lt;li&gt;&lt;strong&gt;بررسی عضویت:&lt;/strong&gt; آیا عنصر در مجموعه است؟&lt;/li&gt;&lt;li&gt;&lt;strong&gt;بررسی زیرمجموعه:&lt;/strong&gt; آیا مجموعه A زیرمجموعه B است؟&lt;/li&gt;&lt;/ul&gt;&lt;/div&gt; &lt;div class="help-section"&gt;&lt;h4&gt;📊 نمایش‌های گرافیکی:&lt;/h4&gt;&lt;ul&gt;&lt;li&gt;&lt;strong&gt;نمودار ون:&lt;/strong&gt; نمایش روابط بین ۲ یا ۳ مجموعه&lt;/li&gt;&lt;li&gt;&lt;strong&gt;محور اعداد:&lt;/strong&gt; نمایش مجموعه‌های عددی روی محور&lt;/li&gt;&lt;li&gt;&lt;strong&gt;نمودار اندازه‌ها:&lt;/strong&gt; مقایسه تعداد اعضای مجموعه‌ها&lt;/li&gt;&lt;/ul&gt;&lt;/div&gt; &lt;div class="help-section"&gt;&lt;h4&gt;🎪 فرمت‌های ورودی پشتیبانی شده:&lt;/h4&gt;&lt;ul&gt;&lt;li&gt;&lt;strong&gt;نمادین:&lt;/strong&gt; {x | x ∈ ℕ, x ≤ 5} یا {1,2,3,4,5}&lt;/li&gt;&lt;li&gt;&lt;strong&gt;کلامی:&lt;/strong&gt; اعداد فرد بین ۱ تا ۱۰ یا اعداد اول کوچکتر از ۱۵&lt;/li&gt;&lt;li&gt;&lt;strong&gt;مستقیم:&lt;/strong&gt; 1,2,3,4,5 یا a,b,c,d,e&lt;/li&gt;&lt;/ul&gt;&lt;/div&gt; &lt;/div&gt; &lt;div class="button-group" style="margin-top:25px;"&gt;&lt;button onclick="showMainMenu()" class="btn btn-primary"&gt;🔙 بازگشت به منوی اصلی&lt;/button&gt;&lt;/div&gt; &lt;/div>;
}
function showSetOperations(){if(AppState.sets.size<2){showMessage('حداقل ۲ مجموعه نیاز است','warning');return;}document.getElementById("step").innerHTML=<div class="step-container"&gt;&lt;h3&gt;🧮 عملیات روی مجموعه‌ها&lt;/h3&gt;&lt;p&gt;تعداد: &lt;strong&gt;${AppState.sets.size}</strong></p><div class="operations-grid"><button onclick="showBinaryOperation('union')" class="btn-operation">∪<br>اجتماع مجموعه‌ها</button><button onclick="showBinaryOperation('intersection')" class="btn-operation">∩<br>اشتراک مجموعه‌ها</button><button onclick="showBinaryOperation('difference')" class="btn-operation">−<br>تفاضل مجموعه‌ها</button><button onclick="showBinaryOperation('symmetricDifference')" class="btn-operation">Δ<br>تفاضل متقارن</button></div><div class="button-group"><button onclick="showMainMenu()" class="btn btn-primary">🏠 منوی اصلی</button></div></div>;} function showBinaryOperation(op){const ns=Array.from(AppState.sets.keys()),nm={union:'اجتماع',intersection:'اشتراک',difference:'تفاضل',symmetricDifference:'تفاضل متقارن'};let sym='';switch(op){case'union':sym='∪';break;case'intersection':sym='∩';break;case'difference':sym='−';break;case'symmetricDifference':sym='Δ';break;}document.getElementById("step").innerHTML=<div class="step-container"><h3>{nm[op]} مجموعه‌ها</h3><div class="form-group"><label class="form-label">اول:</label><select id="setA" class="form-input">latex
{ns.map(x=>`<option value="

{x}">latex
{x}&lt;/option>`).join('')}&lt;/select&gt;&lt;/div&gt;&lt;div class="form-group"&gt;&lt;label class="form-label"&gt;دوم:&lt;/label&gt;&lt;select id="setB" class="form-input"&gt;

{ns.map(x=><option value="${x}">${x}&lt;/option>).join('')}</select></div><div class="form-group"><label class="form-label">نام نتیجه:</label><input type="text" id="resultName" class="form-input" placeholder="نتیجه اجتماع"></div><div class="button-group"><button onclick="performBinaryOperation('latex
{op}')" class="btn btn-success"&gt;🔍 انجام&lt;/button&gt;&lt;button onclick="showSetOperations()" class="btn btn-secondary"&gt;🔙 بازگشت به عملیات&lt;/button&gt;&lt;/div&gt;&lt;/div>`;} function performBinaryOperation(op){const a=document.getElementById('setA').value,b=document.getElementById('setB').value,rn=document.getElementById('resultName').value.trim()||'نتیجه';const sA=AppState.sets.get(a),sB=AppState.sets.get(b);if(!sA||!sB){showMessage('مجموعه‌ها نامعتبر','error');return;}let r=[],sym='',nm='';switch(op){case'union':r=union(sA.elements,sB.elements);sym='∪';nm='اجتماع';break;case'intersection':r=intersection(sA.elements,sB.elements);sym='∩';nm='اشتراک';break;case'difference':r=difference(sA.elements,sB.elements);sym='−';nm='تفاضل';break;case'symmetricDifference':r=symmetricDifference(sA.elements,sB.elements);sym='Δ';nm='تفاضل متقارن';break;}AppState.sets.set(rn,{type:'operation',elements:r,operation:`

{a} {b},infinityType:'none',createdAt:new Date().toISOString()});HistoryManager.pushState(HistoryManager.getCurrentStateForHistory());StorageManager.saveState();updateStats();document.getElementById("step").innerHTML=<div class="step-container"><h3>✅ {a}:</strong> {b}:</strong> {formatSet(r)}</p></div><button onclick="showAllSets()" class="btn btn-success">📋 مشاهده</button><button onclick="showSetOperations()" class="btn btn-info">🧮 بیشتر</button><button onclick="showMainMenu()" class="btn btn-primary">🏠 منوی اصلی</button></div>`;}

function checkMembership(){const ns=Array.from(AppState.sets.keys());if(ns.length===0){showMessage('مجموعه‌ای نیست','warning');return;}document.getElementById("step").innerHTML=<div class="step-container"&gt;&lt;h3&gt;🔍 بررسی عضویت&lt;/h3&gt;&lt;div class="form-group"&gt;&lt;label class="form-label"&gt;عنصر:&lt;/label&gt;&lt;input type="text" id="element" class="form-input" placeholder="5"&gt;&lt;/div&gt;&lt;div class="form-group"&gt;&lt;label class="form-label"&gt;مجموعه:&lt;/label&gt;&lt;select id="targetSet" class="form-input"&gt;${ns.map(x=><option value="${x}">latex
{x}&lt;/option>`).join('')}&lt;/select&gt;&lt;/div&gt;&lt;div class="button-group"&gt;&lt;button onclick="checkElementMembership()" class="btn btn-success"&gt;🔍 بررسی&lt;/button&gt;&lt;button onclick="showMainMenu()" class="btn btn-primary"&gt;🏠 منوی اصلی&lt;/button&gt;&lt;/div&gt;&lt;/div>`;} function checkElementMembership(){const ei=document.getElementById('element').value.trim(),tn=document.getElementById('targetSet').value,ts=AppState.sets.get(tn);if(!ei||!ts){showMessage('نامعتبر','error');return;}let e=ei;const n=Number(ei);if(!isNaN(n)&&ei.trim()!=='')e=n;const im=ts.elements.includes(e),sym=im?'∈':'∉';document.getElementById("step").innerHTML=`<div class="step-container"&gt;&lt;h3&gt;

{im?'✅ عضو است':'❌ نیست'}</h3><div class="set-details"><p><strong>عنصر:</strong> {tn} = {e} {tn}</p></div><button onclick="checkMembership()" class="btn btn-info">🔍 دوباره</button><button onclick="showMainMenu()" class="btn btn-primary">🏠 منوی اصلی</button></div>`;}

function checkSubsets(){const ns=Array.from(AppState.sets.keys());if(ns.length<2){showMessage('۲ مجموعه نیاز است','warning');return;}document.getElementById("step").innerHTML=<div class="step-container"&gt;&lt;h3&gt;📊 زیرمجموعه&lt;/h3&gt;&lt;div class="form-group"&gt;&lt;label class="form-label"&gt;اول:&lt;/label&gt;&lt;select id="subsetCandidate" class="form-input"&gt;${ns.map(x=><option value="${x}">latex
{x}&lt;/option>`).join('')}&lt;/select&gt;&lt;/div&gt;&lt;div class="form-group"&gt;&lt;label class="form-label"&gt;دوم:&lt;/label&gt;&lt;select id="supersetCandidate" class="form-input"&gt;

{ns.map(x=><option value="${x}">${x}&lt;/option>).join('')}</select></div><div class="button-group"><button onclick="checkSubsetRelation()" class="btn btn-success">🔍 بررسی</button><button onclick="showMainMenu()" class="btn btn-primary">🏠 منوی اصلی</button></div></div>;} function checkSubsetRelation(){const a=document.getElementById('subsetCandidate').value,b=document.getElementById('supersetCandidate').value,sA=AppState.sets.get(a),sB=AppState.sets.get(b);if(!sA||!sB){showMessage('نامعتبر','error');return;}const isSub=isSubsetOf(sA.elements,sB.elements),isProp=isSub&&sA.elements.length&lt;sB.elements.length,isEq=JSON.stringify(sA.elements)===JSON.stringify(sB.elements);let rel='',sym='';if(isEq){rel='برابر';sym='=';}else if(isProp){rel='زیرمجموعه سره';sym='⊂';}else if(isSub){rel='زیرمجموعه';sym='⊆';}else{rel='نیست';sym='⊈';}document.getElementById("step").innerHTML=<div class="step-container"><h3>{a}:</strong> {b}:</strong> {a} {b}</p><p><strong>توضیح:</strong> ${rel}&lt;/p&gt;&lt;/div&gt;&lt;button onclick="checkSubsets()" class="btn btn-info"&gt;🔍 دوباره&lt;/button&gt;&lt;button onclick="showMainMenu()" class="btn btn-primary"&gt;🏠 منوی اصلی&lt;/button&gt;&lt;/div>;}

function showUniversalSets(){document.getElementById("step").innerHTML=<div class="step-container"&gt;&lt;h3&gt;🌍 مجموعه‌های جهانی&lt;/h3&gt;&lt;p&gt;مجموعه‌های استاندارد ریاضی:&lt;/p&gt;&lt;div class="sets-list"&gt;${Object.entries(AppState.universalSets).map(([n,e])=><div class="set-item"&gt;&lt;div class="set-name"&gt;${n} <small>(${getSetPersianName(n)})&lt;/small&gt;&lt;/div&gt;&lt;div class="set-content"&gt;${formatSet(e)}</div><div class="infinite-warning">${AppState.infiniteSetsInfo[n]}&lt;/div&gt;&lt;div class="set-actions"&gt;&lt;button onclick="addUniversalSet('${n}')" class="btn btn-success">➕ افزودن</button></div></div>).join('')}&lt;/div&gt;&lt;div class="examples" style="margin-top:20px;"&gt;&lt;strong&gt;📝 گزینه‌ها:&lt;/strong&gt;&lt;div class="example-buttons"&gt;&lt;button onclick="showUniversalSetOperations()" class="btn-example" style="background:#e8f5e9;"&gt;🧮 عملیات روی مجموعه‌های جهانی&lt;/button&gt;&lt;button onclick="checkUniversalMembership()" class="btn-example" style="background:#e3f2fd;"&gt;🔍 بررسی عضویت&lt;/button&gt;&lt;button onclick="checkUniversalSubset()" class="btn-example" style="background:#fff3e0;"&gt;📊 بررسی زیرمجموعه&lt;/button&gt;&lt;/div&gt;&lt;/div&gt;&lt;button onclick="showMainMenu()" class="btn btn-secondary"&gt;🔙 بازگشت به منوی اصلی&lt;/button&gt;&lt;/div>;}
function addUniversalSet(n){if(AppState.sets.has(n)){showMessage("${n}" تکراری,'warning');return;}AppState.sets.set(n,{type:'universal',elements:[...AppState.universalSets[n]],infinityType:'left',createdAt:new Date().toISOString()});HistoryManager.pushState(HistoryManager.getCurrentStateForHistory());StorageManager.saveState();updateStats();showMessage(✅ "{AppState.infiniteSetsInfo[n]}`,'warning',8000);showUniversalSets();}

// راه‌اندازی
document.addEventListener('DOMContentLoaded',function(){console.log('🚀 V.4.40');StorageManager.clearAllData();setTimeout(()=>{const l=document.getElementById('loading');if(l)l.style.display='none';},800);try{SetOperationsTests.runAllTests();}catch(e){}HistoryManager.pushState(HistoryManager.getCurrentStateForHistory());InputTracker.init();SmartKeyboard.init();document.getElementById('startBtn')?.addEventListener('click',startNew);document.getElementById('addSetBtn')?.addEventListener('click',addNewSet);document.getElementById('helpBtn')?.addEventListener('click',showHelp);document.getElementById('debugBtn')?.addEventListener('click',debugAppState);document.getElementById('mainMenuBtn')?.addEventListener('click',goToMainMenu);document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey){if(e.key==='z'){e.preventDefault();undoLastAction();}}});updateStats();showMainMenu();console.log('✅ V.4.40 آماده');});
document.addEventListener('scroll',function(){const b=document.getElementById('scrollToTop');if(b){if(window.pageYOffset>300)b.classList.add('show');else b.classList.remove('show');}});
document.getElementById('scrollToTop')?.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});