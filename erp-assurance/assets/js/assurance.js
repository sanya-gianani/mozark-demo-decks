
{
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ST={live:['live','Live'],soon:['soon','Coming soon'],dev:['dev','In development']};

const STDS=[
{id:'eu',n:'EU AI Act',r:'European Union'},
{id:'sg',n:'Singapore: MAS AI Risk Management Guidelines (Oct 2026), IMDA Agentic AI framework, AI Verify',r:'Singapore'},
{id:'de',n:'Germany: BSI AIC4, C5:2026 and A5',r:'Germany'},
{id:'rbi',n:'RBI RAAI Guidance 2026 and FREE-AI',r:'India'},
{id:'certin',n:'CERT-In: AI Security Auditing Guidelines (Nov 2026) and AIBOM',r:'India'},
{id:'nsa',n:'NSA CNSA 2.0: quantum-resistant cryptography',r:'United States'},
{id:'nist',n:'NIST AI Risk Management Framework',r:'United States'},
{id:'iso',n:'ISO/IEC 42001',r:'International'}];

const BOX=[
{id:'reg',fc:['Choose models or agents|from any provider or your own','Run scenarios|real devices, virtual browsers, real networks',['Score per task|A–G','Voice of customer check|Digital Life Map'],'*Registry entry|scores and evidence','Feeds the risk abacus'],t:'Model and agent registry',s:'live',d:'Register models and agents and score them on real test runs and customer feedback.',
 aud:['pub','com','dev','user','large','law'],stds:['eu','sg','rbi','certin','nist','iso','nsa'],
 how:['Pick the models or agents to register.','Mozark runs them through scenarios on its test infrastructure.','Results are checked against voice-of-customer feedback from the Digital Life Map.','Each entry gets scores per task type A–G.'],
 proof:['Built from 10,000+ Digital Life Map runs','Model registry paper (planned)'],
 cm:{eu:'Supports keeping an inventory of systems and the registration expected for high-risk AI.',sg:'Gives the testing evidence AI Verify style reporting asks for.',rbi:'An inventory of models in use, as FREE-AI expects of regulated entities.',nist:'Map: knowing which systems exist and what they do.',iso:'AI system inventory within the management system.',certin:'AIBOM: a record of the models, datasets and components behind each system.',nsa:'A cryptographic inventory per model and agent, the first step of any CNSA 2.0 transition.'}},
{id:'abacus',fc:['Agent to assess',['A|Find','B|Understand','C|Create','D|Analyse','E|Decide','F|Act','G|Interact'],['Scale|S1–S3','Scope|C1–C4','Reversibility|R1–R3'],'Response ladder|controls lower effective risk',['T1|low','T2','T3','*T4|highest']],t:'Risk abacus',s:'live',d:'Break the agent into tasks A–G and score each on scale, scope and reversibility. Try the calculator below.',
 aud:['pub','large','small','audit'],stds:['eu','sg','de','rbi','certin','nist','iso'],
 how:['Split the agent into its tasks: Find A, Understand B, Create C, Analyse D, Decide E, Act F, Interact G.','Score each task on scale, scope and reversibility, ten sub-dimensions from 1 to 3. The highest in each dimension counts, and the three add up to a score from 3 to 9.','Apply the response ladder to adjust for controls in place.','Each task lands in a risk tier, T1 to T4.'],
 proof:['A Risk Assurance Framework for Autonomous Agents, sections 4–5'],
 cm:{eu:'Feeds the risk classification and risk management steps.',sg:'Maps to risk assessment in the Model AI Governance Framework.',de:'Supports risk analysis in BSI-style criteria.',rbi:'Risk-based tiering of AI use cases.',nist:'Map and Measure: identifying and rating risk.',iso:'AI risk assessment and impact assessment.',certin:'Feeds the eight-factor risk score that places a system in one of four tiers, Low to Critical.'}},
{id:'runs',fc:['Risk tier per task','Risk-vs-runs curve|one per task','*Agent test budget|sum of its tasks\u2019 runs',['Evaluation mix|adjustable within tier ranges','Scenario table'],'Test case manager|scenarios',['Data and profile generators','Orchestrator|builds the test runs'],'Device farm|real devices and virtual browsers','Results checked against observability|awarded patent'],t:'Test run abacus',s:'soon',d:'The second abacus. The risk abacus gives each task a tier; the test run abacus turns that tier into the number of test runs the task needs, and the data and hardware combinations to spread them across. Two kinds of runs, same logic: 3a sizes runs for a single agent from its task tiers; 3b sizes runs for a daisy chain from its chain tier, with hand-off and end-to-end scenarios.',
 aud:['large','small','com','dev','user','audit'],stds:['eu','sg','de','certin','nist','iso'],
 how:['Each task has a risk-versus-runs curve.','The agent total is the sum of its tasks’ runs.','Runs are spread across evaluation categories and scenarios, adjustable within Mozark’s ranges per tier.','The orchestrator executes them on the device farm.'],
 proof:['Test budget method, in the risk assurance white paper','Awarded patent: synthetic runs checked against observability'],
 extra:'Under the hood: test case manager, data and profile generators, orchestrator and device farm. See Test infrastructure.',
 cm:{eu:'Evidence for accuracy, robustness and testing requirements.',sg:'Technical testing in the AI Verify style.',de:'Test evidence for robustness criteria.',nist:'Measure: test, evaluation, verification and validation.',iso:'Verification and validation records.',certin:'Test evidence across the audit areas, such as data privacy, fairness and cybersecurity.'}},
{id:'cert',fc:['Test run results',['Level 1 · Agent Assured|black box, from test runs','Level 2 · White-Box Verified|code review, incl. CNSA 2.0 cryptography'],'Judge evaluation|is the evaluator trustworthy? (filed patent)',['Standard|90%','Enhanced|95%','Premium|99%'],'*Attestation issued by auditor|e.g. Level 2 · White-Box Verified, Premium','Continuous monitoring'],t:'Certification',s:'live',d:'Three levels for what is covered: Agent Assured, White-Box Verified, Chain Assured. Three grades for confidence: Standard (90%), Enhanced (95%), Premium (99%). The grade sets the risk premium.',
 aud:['pub','large','audit','law'],stds:['eu','sg','de','rbi','certin','iso','nsa'],
 how:['Level 1 · Agent Assured: black-box assurance from test runs.','Level 2 · White-Box Verified: adds review of the agent’s code, including CNSA 2.0 cryptography. Recommended, optional.','Level 3 · Chain Assured: a daisy chain of assured agents, after chain test runs.','Each certificate carries a grade: Standard (90%), Enhanced (95%) or Premium (99%) confidence. The grade sets the risk premium.','An auditor uses Mozark to issue the attestation, for example “Level 2 · White-Box Verified, Premium (99%)”.'],
 proof:['Filed patent: judge evaluation (evaluator trust)','Certificate tiers in the white paper'],
 cm:{eu:'Supports conformity assessment and technical documentation.',sg:'A third-party testing report for governance reviews.',de:'Audit evidence against a criteria catalogue.',rbi:'Independent validation of AI models.',iso:'Evidence for internal audit and certification.',certin:'From Tier 2 up, an independent audit by a CERT-In empanelled auditor. Level 2 white-box review draws on the AIBOM.',nsa:'Level 2 white-box review checks the cryptography in the agent\u2019s code against CNSA 2.0: ML-KEM-1024 for key establishment, ML-DSA-87 for signatures, AES-256, SHA-384/512, LMS/XMSS for firmware signing. Pairs with CERT-In\u2019s cryptographic BOM.'}},
{id:'chain',fc:['Certified agents','Map hand-offs|who passes what to whom',['Path','Push','Impact'],'*Chain tier','Chain test runs|3b','Level 3 · Chain Assured'],t:'Daisy-chain assurance',s:'dev',d:'Each agent keeps its abacus tier. Path, Push and Impact show how risk travels between them and set a chain tier, which feeds chain test runs.',
 aud:['large','audit'],stds:['eu','certin','nist','nsa'],
 how:['Start from agents that are already certified; their abacus tiers stand.','Map how they pass work to each other.','Score the chain on Path, Push and Impact.','Take the higher of the calculated chain tier and the riskiest agent\u2019s tier.','Size chain test runs (3b) from that tier. Method still being designed.'],
 proof:['Next step after agent assurance, in the white paper'],
 cm:{eu:'Systems that combine several AI components.',nist:'Third-party and composite-system risk.',certin:'AI agents are in scope of the audit guidelines.',nsa:'Links between agents and tools use CNSA 2.0 key establishment and signatures.'}},
{id:'mon',fc:['Agent in production',['Demand|tasks, data, volume','Failure rate','Latency'],'Synthetic test runs continue|full trace-level checks','Checked against observability|awarded patent',['*Within bounds|certificate stays valid','Drift detected|back to risk abacus and test runs']],loop:'Monitoring loop feeds back into steps 2 and 3',t:'Continuous monitoring',s:'live',d:'Keep certificates valid in production with synthetic runs and light observation.',
 aud:['pub','large','small','audit'],stds:['eu','sg','rbi','certin','nist','iso','nsa'],
 how:['In production, Mozark watches only demand (tasks, data, volume), failure rate and latency.','Synthetic test runs keep running, with full trace-level checks.','Drift sends the agent back to risk scoring and test runs.'],
 proof:['Awarded patent: synthetic runs checked against observability','Filed patent: right-to-forget inference (memory retention)'],
 cm:{eu:'Post-market monitoring.',sg:'Ongoing monitoring and review.',rbi:'Continuous monitoring of model behaviour.',nist:'Manage: monitoring and response.',iso:'Monitoring, measurement and continual improvement.',certin:'Reportable AI incidents within six hours, with 180-day log retention.',nsa:'Tracks progress against CNSA 2.0 transition deadlines and flags RSA or ECC still in use.'}}];

const AUD={pub:'Regulators',com:'Community',large:'Large enterprise',small:'Small business',audit:'Audit partners',law:'Law partners',dev:'Developers',user:'User community'};
const DLMD={
UAE:{r:[89,313,400],c:[['AWS',81],['Fastly',40],['Cloudflare',31],['GCP',22]]},
Australia:{r:[98,104,175],c:[['AWS',63],['Fastly',52],['Cloudflare',46],['GCP',27]]},
France:{r:[99,107,143],c:[['GCP',64],['AWS',62],['Fastly',44],['Cloudflare',32]]},
India:{r:[92,193,342],c:[['AWS',84],['Fastly',80],['GCP',73],['Cloudflare',39]]},
Indonesia:{r:[98,114,212],c:[['AWS',72],['GCP',69],['Fastly',60],['Cloudflare',22]]},
Japan:{r:[99,99,140],c:[['AWS',64],['GCP',59],['Fastly',50],['Cloudflare',48]]},
Mexico:{r:[93,189,322],c:[['AWS',71],['GCP',69],['Fastly',53],['Cloudflare',34]]},
Morocco:{r:[94,487,592],c:[['AWS',55],['Fastly',36],['GCP',30],['Cloudflare',24]]},
Singapore:{r:[98,107,172],c:[['GCP',68],['AWS',66],['Cloudflare',44],['Fastly',43]]},
'South Africa':{r:[92,243,339],c:[['AWS',83],['Cloudflare',79],['GCP',67],['Fastly',32]]},
Spain:{r:[96,180,248],c:[['GCP',70],['AWS',64],['Fastly',55],['Cloudflare',54]]},
UK:{r:[100,82,118],c:[['GCP',69],['AWS',66],['Fastly',58],['Cloudflare',47]]},
USA:{r:[96,186,259],c:[['AWS',73],['GCP',66],['Fastly',52],['Cloudflare',48]]}};
const AIVOC=[['ChatGPT',32,40648],['Perplexity',30,938],['Gemini',23,32288],['Claude',23,3133],['Grok',14,3863],['Microsoft Copilot',-1,40],['DeepSeek',-41,2313]];
let dcty='India';
const vth=(t,rows)=>`<div class="vth"><b>Voice of customer: ${E(t)}</b>${rows.map(r=>`<div><span>${E(r[0])}</span><b class="${r[2]?'neg':''}">${r[1]}%</b></div>`).join('')}</div>`;
const dbar=(l,v,max,sub)=>`<div class="vb"><span class="vl">${E(l)}${sub?`<small>${E(sub)}</small>`:''}</span><span class="vt" style="--x:0">${v>=0?`<i class="pos" style="left:50%;width:${Math.min(50,v/max*50)}%"></i>`:`<i class="neg" style="right:50%;width:${Math.min(50,-v/max*50)}%"></i>`}</span><b>${v}</b></div>`;
const sbar=(l,v,sub)=>`<div class="vb"><span class="vl">${E(l)}${sub?`<small>${E(sub)}</small>`:''}</span><span class="vt sb"><i class="pos" style="left:0;width:${v}%"></i></span><b>${v}</b></div>`;
function dlmHtml(){
 const d=DLMD[dcty],m=CTY[dcty]||[];
 return `<div class="voc" style="margin-top:0"><div class="ctys">${Object.keys(DLMD).map(c=>`<button class="chip${c===dcty?' on':''}" data-dlm="${E(c)}">${E(c)}</button>`).join('')}</div>
 <div class="vk"><div><strong>${m[0]?E(m[0][0]):'–'}</strong><span>best model here (score ${m[0]?m[0][1]:'–'})</span></div><div><strong>${d.r[0]}</strong><span>reachability score</span></div><div><strong>${d.c[0][0]}</strong><span>top cloud for API traffic (${d.c[0][1]})</span></div><div><strong>${d.r[1]} ms</strong><span>time to first byte</span></div></div>
 <div class="vg"><div><h4>1 · Model scores and voice of customer, by task</h4>${(()=>{const M=['deepseek-flash','deepseek-v4-pro','gpt-5.4-mini','gpt-6-luna'],PV={'deepseek-flash':-11,'deepseek-v4-pro':-11,'gpt-5.4-mini':-36,'gpt-6-luna':-36};
 const cap=(a,b)=>`<span class="cap"><span class="cs${a==null?' e':''}">${a==null?'':a}</span><span class="cv${b!=null&&b<0?' n':''}">${b==null?'':(b>0?'+':'')+b}</span></span>`;
 const ov=M.map(k=>{const r=m.find(x=>x[0]===k);return r?r[1]:null});
 return `<div class="capkey"><span class="cap" style="min-width:150px"><span class="cs">Test</span><span class="cv">Customers</span></span> test score 0–100 · customer score −100 to +100</div><div class="scroll"><table class="cb mt"><tr><th>Task</th>${M.map(k=>`<th>${E(k)}</th>`).join('')}</tr>
 <tr class="ovr"><td><b>Overall, ${E(dcty)}</b></td>${M.map((k,i)=>`<td>${cap(ov[i],PV[k])}</td>`).join('')}</tr>
 ${CMB.map(t=>`<tr><td>${E(t[0]+' · '+t[1])}</td>${M.map((k,i)=>`<td>${cap(t[2]?t[2][i]:null,t[4])}</td>`).join('')}</tr>`).join('')}</table></div>`})()}
 <p class="note">Blank test score = task not yet in the public registry. Customer score: on the overall row, reviews that name the provider (both DeepSeek variants share DeepSeek’s, both GPT models share OpenAI GPT’s); on each task row, reviews of six AI apps about that task, until reviews are split by provider and task. Task test scores are pooled across the 13 countries (Tier 2, retail refunds suite).</p>${vth('answers',[['Answer and reasoning quality, share of complaints',12.8,1],['Image understanding and generation, share of complaints',5.8,1],['Answer quality, share of praise',1.1]])}
 <h4>2 · Model reachability in ${E(dcty)}</h4>${sbar('Reachability score (out of 100)',d.r[0],'all tracked apps, incl. AI apps')}<div class="vb"><span class="vl">Time to first byte</span><span></span><b style="white-space:nowrap">${d.r[1]} ms</b></div><div class="vb"><span class="vl">Total load time</span><span></span><b style="white-space:nowrap">${d.r[2]} ms</b></div><p class="note">Mozark DLM, previous calendar week. ms = milliseconds; lower is better.</p>${vth('reliability',[['App crashes, share of complaints',6.7,1],['Response speed and performance, share of praise',0.7]])}</div>
 <div><h4>3 · Cloud infrastructure for models in ${E(dcty)}</h4>${d.c.map(x=>sbar(x[0],x[1])).join('')}<p class="note">Score out of 100, higher is better. Cloud ranking for API workloads, DLM data window 16 Nov 2026. Azure: no data yet.</p>${vth('capacity',[['Usage limits and throttling, share of complaints',16.2,1]])}
 <h4>4 · Voice of customer: AI apps</h4>${AIVOC.map(x=>dbar(x[0],x[1],50,x[2].toLocaleString('en')+' reviews')).join('')}<p class="note">Brand score from online reviews, all tracked markets (−100 to +100). Voice-of-customer themes in each panel are shares of all tracked reviews across markets, from Mozark DLM.</p><div class="cm" style="margin-top:8px"><b>Why panels 1 and 4 differ, for now.</b> Panel 4 scores the apps customers use (ChatGPT, Gemini, Claude, DeepSeek and others), from all their reviews. Panel 1 scores the specific models Mozark tests, so it can only use the smaller set of reviews that name a provider, and those are not yet split by task. Once reviews are tagged by model and task, both panels will use the same customer scores, per model and per task.</div></div></div></div>`}
const INFRA=[
{st:['abacus','runs','cert','chain','mon'],t:'Test case manager',d:'Test cases, plans, requirements, runs and bugs in one place, with failure analysis, root cause and a suggested fix on every failed run.',q:'Why did yesterday’s checkout run fail, and what should we fix?'},
{st:['reg','abacus','runs'],t:'Test case generator',d:'Writes test cases from requirements, screens or a knowledge base, suggests a test plan, and finds duplicates to clean up.',q:'Generate test cases for the refund flow from these screens.'},
{st:['reg','runs'],t:'Test Data Hub',d:'Imports your schema, generates realistic related data and mock services, and reserves rows so parallel runs never clash.',q:'Create 500 customer profiles with linked orders for India.'},
{st:['runs','chain'],t:'Interact: web test authoring',d:'Builds a web test case on a live Chrome session from plain-language steps, with versions, variables and replay.',q:'Open our login page, sign in and check the dashboard loads.'},
{st:['reg','runs','mon'],t:'Device farm: real devices',d:'Live sessions on real Android and iOS phones in chosen countries and networks, with screenshots, video and network logs.',q:'Run our app’s sign-up journey on an Android phone in Singapore.'},
{st:['reg','runs','chain','mon'],t:'Web runs on the cloud hub',d:'Runs Playwright suites on cloud Chrome or Edge at any resolution, with screenshots and network logs attached to results.',q:'Run our web regression suite on Edge at 1920×1080.'},
{st:['cert'],t:'Workspace and usage',d:'Organisations, projects, apps, users and roles, plus plan entitlements and usage reports, the same as the admin console.',q:'Show this month’s usage for my project.'}];

const WP='assets/docs/Mozark_Risk_Assurance_Framework_White_Paper_v2.pdf';
const DLM={t:'Digital Life Map: country benchmarks',d:'Mozark’s map of 10,000+ runs across countries: app experience, reachability, CDN performance and voice-of-customer scores over time. It is the connectivity and customer backdrop for the registry’s results by country.',q:'How does our app’s experience in France compare with rivals this month?'};
const LIB=[
{st:['abacus','runs','cert','chain','mon'],k:'White paper',t:'A Risk Assurance Framework for Autonomous Agents',d:'Risk tiers, tasks A–G, the model registry, bottom-up test runs, certificates and continuous monitoring.',u:WP,ul:'Read the full paper (PDF)'},
{st:['reg'],k:'White paper · Section 3',t:'Seven tasks and the model registry',d:'What an agent does, where its risk sits, and how models are scored per task.',u:WP,ul:'Read it in the white paper (PDF)'},
{st:['abacus'],k:'White paper · Sections 4–5',t:'Scoring the agent and committing controls',d:'Scale, scope and reversibility set the tier; controls committed before testing set the residual tier and the response ladder.',u:WP,ul:'Read it in the white paper (PDF)'},
{st:['runs'],k:'White paper · Sections 6–9',t:'Test budget, eval spread, variants and pass rules',d:'How many runs each task needs, how they are spread, and how each task passes.',u:WP,ul:'Read it in the white paper (PDF)'},
{st:['cert'],k:'White paper · Sections 10–11',t:'Attestation, levels, grades and the national gate',d:'How an auditor attests at a level and grade, and the extra gate for government agents.',u:WP,ul:'Read it in the white paper (PDF)'},
{st:['cert'],k:'White paper · Section 14',t:'The testing route',d:'The same flow without an auditor: the tester picks the confidence level and gets pass or fail.',u:WP,ul:'Read it in the white paper (PDF)'},
{st:['chain'],k:'White paper · Section 12',t:'Agent registry, chains and production',d:'The registry as a standing control, and assuring agents again as a chain.',u:WP,ul:'Read it in the white paper (PDF)'},
{st:['mon'],k:'White paper · Section 13',t:'Continuous monitoring',d:'After go-live, synthetic runs never stop: the run rate is set by how fast a rise in failures must be detected.',u:WP,ul:'Read it in the white paper (PDF)'},
{st:['runs','mon'],k:'Patent, awarded · US 11,243,866 B1',t:'Synthetic test runs checked against observability',d:'Fuses active test runs with passive data from real devices to score the experience users actually get.',u:'https://patents.google.com/patent/US11243866B1/en',ul:'Read the patent',f:1},
{st:['reg','runs','cert'],k:'Patent application, filed',t:'Certifiable forgetting',d:'An independent test and certificate that a model really let go of data it was told to erase.',f:1},
{st:['cert'],k:'Patent, filed',t:'Judge evaluation',d:'Measuring how far an AI evaluator can be trusted.'},
{st:['runs'],k:'Open source · shared thought leadership',t:'Optics framework',d:'Apache 2.0 test automation for Android, iOS, web, smart TV and BLE devices, with self-healing locators. Anyone can build on it and contribute their own checks.',l:[['Docs','https://optics-framework.org'],['GitHub','https://github.com/mozarkai/optics-framework']]},
];
let aud=null,row=null,std=null;
const $=s=>document.querySelector(s);
$('#stds').insertAdjacentHTML('beforeend',[{id:'',n:'All'}].concat(STDS).map(s=>`<button class="chip${s.id?'':' on'}" data-s="${s.id}">${E(s.id?s.n.split(':')[0]:s.n)}</button>`).join(''));
const paint=()=>{
 document.querySelectorAll('[data-a]').forEach(el=>el.classList.toggle('on',el.dataset.a===aud&&(el.dataset.r===row||['dev','user','law'].includes(aud))));
 document.querySelectorAll('#stds .chip').forEach(c=>c.classList.toggle('on',c.dataset.s===(std||'')));
 const n=$('#stdnote');
 if(std){const s=STDS.find(x=>x.id===std);n.innerHTML=`<h3>${E(s.n)}</h3><p>${E(BOX.filter(b=>b.cm[std]).map(b=>b.t).join(', '))} apply. ${OV[std]?'Open a step to see this standard’s own steps drawn into its flowchart.':'Open a step to see how it maps.'}</p><p class="note">Mapping for discussion.</p>`;n.classList.add('show')}else n.classList.remove('show');
 if(view==='all')draw();
};
const MER={
all:[
'S(["Model or agent"]) --> reg["1 · Model and agent registry"]',
'reg --> abacus["2 · Risk abacus"]',
'abacus --> runs["3 · Test run abacus"]',
'runs --> P{"Passes for its tier?"}',
'P -->|"No: fix and rerun"| runs',
'P -->|"Yes"| cert["4 · Certification"]',
'cert --> Q{"Part of a multi-agent chain?"}',
'Q -->|"Yes"| chain["5 · Daisy-chain assurance<br/>Path × Push × Impact"]',
'chain --> chainruns["3b · Chain test runs"]',
'chainruns --> P2{"Chain passes for its tier?"}',
'P2 -->|"No: fix the weakest link"| chainruns',
'P2 -->|"Yes"| cc[["Level 3 · Chain Assured"]]',
'cc --> mon',
'Q -->|"No"| mon["6 · Continuous monitoring"]',
'mon -.->|"drift or new demand"| abacus'],
reg:[
'a(["Model or agent submitted"]) --> b{"Already in the registry?"}',
'b -->|"Yes"| c{"New version?"}',
'c -->|"No"| z["Reuse existing scores"]',
'c -->|"Yes"| d',
'b -->|"No"| d["Run scenarios on real devices,<br/>virtual browsers, real networks"]',
'd --> e["Score each task A–G"]',
'e --> f{"Matches voice of customer?<br/>Digital Life Map"}',
'f -->|"No"| g["Flag the gap and investigate"]',
'g --> d',
'f -->|"Yes"| h[["Registry entry published"]]',
'z --> to_abacus',
'h --> to_abacus(["Next: 2 · Risk abacus"])'],
abacus:[
'a(["Agent to assess"]) --> b["Split into tasks A–G<br/>Find · Understand · Create · Analyse · Decide · Act · Interact"]',
'b --> c["Score each task:<br/>Scale · Scope · Reversibility"]',
'c --> d{"Controls in place?<br/>response ladder"}',
'd -->|"Yes"| e["Lower effective risk"]',
'd -->|"No"| f["Keep raw risk"]',
'e --> g{"Risk tier"}',
'f --> g',
'g -->|"T1"| t1["Light test budget"]',
'g -->|"T2 or T3"| t2["Standard test budget"]',
'g -->|"T4"| t4["Heavy test budget,<br/>Level 2 white box recommended"]',
'g -.->|"National or government use"| n["National gate review"]',
't1 --> to_runs',
't2 --> to_runs',
't4 --> to_runs',
'n --> to_runs(["Next: 3 · Test run abacus"])'],
runs:[
'a(["Risk tier for each task"]) --> b["Runs per task<br/>from its risk-vs-runs curve"]',
'b --> c["Agent test budget<br/>= sum of task runs"]',
'c --> d["Spread by evaluation mix × scenario table"]',
'd --> e["Scenarios in the test case manager"]',
'e --> f["Data and profile generators"]',
'f --> g["Orchestrator builds and schedules test runs"]',
'g --> h["Execute on the device farm"]',
'h --> wv["Workflow validation"]',
'wv --> mem["Memory: does it forget what it should?<br/>right-to-forget inference, filed patent"]',
'mem --> i{"Results match observability?"}',
'i -->|"No"| j["Investigate: test fault or system fault"]',
'j --> g',
'i -->|"Yes"| k{"Meets the pass rate for its tier?"}',
'k -->|"No"| l["Fix the agent and rerun"]',
'l --> g',
'k -->|"Yes"| to_cert(["Next: 4 · Certification"])'],
cert:[
'a(["Test run results"]) --> b{"Level 2 white box requested?"}',
'b -->|"No"| c["Level 1 · Agent Assured<br/>black-box evidence from test runs"]',
'b -->|"Yes"| d["Level 2 · White-Box Verified<br/>code review"]',
'd --> e{"Cryptography meets CNSA 2.0?"}',
'e -->|"No"| f["Flag RSA or ECC,<br/>agree a remediation plan"]',
'f --> d',
'e -->|"Yes"| c2["Level 2 evidence<br/>black box + white box"]',
'c --> g["Judge evaluation:<br/>can the evaluator be trusted?"]',
'c2 --> g',
'g --> h{"Confidence reached"}',
'h -->|"99% or more"| ga["Premium grade"]',
'h -->|"95% or more"| gb["Enhanced grade"]',
'h -->|"90% or more"| gc["Standard grade"]',
'h -->|"Below 90%"| r["Not certified"]',
'r --> to_runs(["Back to 3 · Test runs"])',
'ga --> i[["Auditor issues attestation<br/>e.g. Level 2 · White-Box Verified, Premium (99%)"]]',
'gb --> i',
'gc --> i',
'i --> q{"Part of a multi-agent chain?"}',
'q -->|"Yes"| to_chain(["Next: 5 · Daisy-chain"])',
'q -->|"No"| to_mon(["Next: 6 · Monitoring"])'],
chain:[
'a(["Certified agents to chain"]) --> b["Map the hand-offs<br/>who passes what to whom"]',
'b --> c{"Every agent certified?"}',
'c -->|"No"| d["Certify the missing agent,<br/>steps 1 to 4"]',
'd --> c',
'c -->|"Yes"| p["Path: how work and data travel<br/>between agents, traced via observability"]',
'p --> u["Push: can one agent push the next off course?<br/>replayed scenarios"]',
'u --> i["Impact: scale, scope and reversibility<br/>of the chain\u2019s final action"]',
'i --> t{"Chain risk higher than<br/>its riskiest agent?"}',
't -->|"Yes"| t1["Chain tier = calculated chain tier"]',
't -->|"No"| t2["Chain tier = riskiest agent\u2019s tier"]',
't1 --> to_runs_chain',
't2 --> to_runs_chain(["Next: 3b · Chain test runs"])'],
runs_chain:[
'a(["Chain tier from step 5"]) --> b["Runs per hand-off<br/>from the chain risk-vs-runs curve"]',
'b --> c["Chain test budget<br/>= hand-off runs + end-to-end runs"]',
'c --> d["Spread by evaluation mix × chain scenario table<br/>hand-offs, failure propagation, end to end"]',
'd --> e["Chain scenarios in the test case manager"]',
'e --> f["Data and profile generators"]',
'f --> g["Orchestrator runs the scenarios<br/>across every agent in the chain"]',
'g --> h["Execute on the device farm"]',
'h --> wv["Workflow validation across the chain"]',
'wv --> mem["Memory: is forgotten data<br/>passed between agents?"]',
'mem --> i{"Results match observability<br/>along the whole path?"}',
'i -->|"No"| j["Investigate: test fault or chain fault"]',
'j --> g',
'i -->|"Yes"| k{"Meets the pass rate for the chain tier?"}',
'k -->|"No"| l["Fix the weakest link and rerun"]',
'l --> g',
'k -->|"Yes"| cg{"Confidence reached"}',
'cg -->|"99% / 95% / 90%"| cc[["Level 3 · Chain Assured<br/>Premium, Enhanced or Standard"]]',
'cg -->|"Below 90%"| l',
'cc --> to_mon(["Next: 6 · Monitoring"])'],
mon:[
'a(["Agent in production"]) --> b["Observe demand, failure rate, latency"]',
'a --> c["Synthetic test runs keep running,<br/>full trace-level checks"]',
'b --> d{"Demand changed?<br/>new tasks, data or volume"}',
'c --> e{"Matches observability?"}',
'd -->|"No"| ok[["Certificate stays valid"]]',
'e -->|"Yes"| ok',
'd -->|"Yes"| f["Rescore risk"]',
'e -->|"No"| x["Investigate drift"]',
'x --> f',
'f --> g["Extra test runs"]',
'g --> j{"Still passes?"}',
'j -->|"Yes"| ok',
'j -->|"No"| k["Suspend or downgrade the certificate"]',
'k --> to_abacus(["Back to 2 · Risk abacus"])']};

const OV={
eu:{
 reg:{l:['h -.-> x1{"EU: high-risk use?<br/>Annex III, e.g. credit scoring, hiring"}','x1 -.->|"Yes"| x2["EU: register in the EU database<br/>before going to market (Art. 49)"]','x1 -.->|"No"| x3["EU: transparency duties,<br/>e.g. disclose AI interaction (Art. 50)"]'],
  p:['Classify each system as high-risk or not, and register high-risk systems in the EU database before use.','Registry entry with purpose, task scores and evidence, ready for the database record.','Provider registers; Mozark supplies the evidence.']},
 abacus:{l:['c -.-> x1["EU: risk management system<br/>across the lifecycle (Art. 9)"]','g -.->|"T4 in public services,<br/>credit or insurance"| x2["EU: fundamental rights<br/>impact assessment (Art. 27)"]'],
  p:['A documented risk management system that runs for the whole lifecycle; some deployers also owe a fundamental rights impact assessment.','Task-level Path, Push and Impact scores and the tier, as the risk record.','Provider owns the risk system; deployer owns the impact assessment.']},
 runs:{l:['k -.-> x1["EU: accuracy, robustness and<br/>cybersecurity evidence (Art. 15)"]','h -.-> x2["EU: automatic event logs<br/>kept by the system (Art. 12)"]'],
  p:['Show the system reaches declared levels of accuracy, robustness and cybersecurity, and keeps logs.','Test run results by task and scenario, with observability traces.','Provider, using Mozark test evidence.']},
 cert:{l:['i -.-> x1{"EU: biometrics use case?"}','x1 -.->|"Yes"| x2["EU: notified body<br/>conformity assessment"]','x1 -.->|"No"| x3["EU: internal control (Annex VI),<br/>declaration of conformity and CE mark"]'],
  p:['Conformity assessment before market, with technical documentation (Annex IV), declaration of conformity and CE marking.','Certificate, grade and the test and white-box evidence as technical documentation.','Provider, or a notified body for biometrics; an auditor can attest using Mozark.']},
 chain:{l:['b -.-> x1["EU: whoever substantially modifies or<br/>rebrands a system takes on provider duties (Art. 25)"]'],
  p:['Responsibilities along the AI value chain: an integrator can become the provider.','Hand-off map and chain tier showing who changed what.','The chain operator.']},
 mon:{l:['b -.-> x1["EU: post-market monitoring plan (Art. 72)"]','k -.-> x2["EU: report serious incidents<br/>within 15 days (Art. 73)"]'],
  p:['Collect and review performance data after launch; report serious incidents to the market surveillance authority.','Continuous synthetic runs and production signals, with dated drift findings.','Provider reports; Mozark supplies monitoring evidence.']}},
certin:{
 reg:{l:['h -.-> x1["CERT-In: AI inventory entry"]','x1 -.-> x2["CERT-In: AIBOM<br/>models, datasets, components"]'],
  p:['Keep an AI inventory, with an AI bill of materials for each system.','Registry entry plus a component and cryptography list.','The organisation running the AI.']},
 abacus:{l:['c -.-> x1["CERT-In: eight factors, each 1–4<br/>impact, autonomy, data, scale, reversibility,<br/>sector, adversarial exposure, auditability"]','x1 -.-> x2{"CERT-In score 8–32"}','x2 -.->|"8–12"| x3["Tier 1 Low"]','x2 -.->|"13–19"| x4["Tier 2 Moderate"]','x2 -.->|"20–26"| x5["Tier 3 High"]','x2 -.->|"27–32"| x6["Tier 4 Critical"]','x1 -.-> x7["CERT-In: escalate tier if it acts on its own,<br/>has privileged access or can’t be stopped"]'],
  p:['Score eight factors from 1 to 4; the total sets Tier 1 to 4. Autonomous execution, privileged access or no safe stop raise the tier.','Scale, scope and reversibility already cover most factors, with autonomy in scope (C3). Mozark maps its T1–T4 straight onto CERT-In’s tiers.','The organisation; an auditor can raise the tier.']},
 runs:{l:['d -.-> x1["CERT-In: threat model drives scenarios;<br/>test approval gates and least privilege"]'],
  p:['Threat models for each AI system; agents need human approval gates and least-privilege access.','Scenarios built from the threat model, with results per threat.','The organisation; reviewed by the auditor.']},
 cert:{l:['i -.-> x1{"CERT-In tier"}','x1 -.->|"Tier 1"| x2["Self-assessment, yearly"]','x1 -.->|"Tier 2"| x3["Internal audit + empanelled<br/>independent audit, yearly"]','x1 -.->|"Tier 3"| x4["Empanelled third-party audit,<br/>up to every six months"]','x1 -.->|"Tier 4"| x5["Empanelled audit +<br/>continuous monitoring"]'],
  p:['From Tier 2 up, an independent audit by a CERT-In empanelled organisation; more often and with continuous monitoring at the top tiers.','Certificate, grade, test runs and white-box review packaged for the auditor.','A CERT-In empanelled auditor, using Mozark.']},
 chain:{l:['p -.-> x1["CERT-In: multi-agent systems in scope;<br/>autonomy can escalate the chain tier"]'],
  p:['Agentic and multi-agent systems are covered, with extra threats.','Chain tier and hand-off map.','The organisation and its auditor.']},
 mon:{l:['x -.-> x1["CERT-In: report AI incidents<br/>within six hours"]','b -.-> x2["CERT-In: keep logs 180 days"]'],
  p:['Report reportable AI incidents within six hours and keep logs for 180 days.','Timestamped drift and incident findings from continuous runs.','The organisation reports to CERT-In.']}},
rbi:{
 reg:{l:['h -.-> x1["RBI: inventory entry<br/>purpose, owner, risk tier, model, data,<br/>autonomy, testing status, incidents"]','a -.-> x2{"RBI: third-party model?"}','x2 -.->|"Yes"| x3["RBI: due diligence;<br/>provider gives notice of model changes"]'],
  p:['Keep an inventory of AI systems and material use cases, including experiments, and do due diligence on third-party AI.','Registry entry covering each inventory field, plus third-party model scores.','The regulated entity, which stays accountable for third-party AI.']},
 abacus:{l:['g -.-> x1["RBI: materiality tier low, medium or high;<br/>re-review when scale, autonomy or impact change"]'],
  p:['Assess materiality and assign a risk tier; review again on material change.','Mozark tiers, with T1 to T4 mapped onto RBI’s low to high.','The regulated entity.']},
 runs:{l:['d -.-> x1["RBI: back-testing, stress and scenario tests;<br/>performance, fairness, explainability, security"]','k -.-> x2{"RBI: high impact?"}','x2 -.->|"Yes"| x3["RBI: structured red-team exercise"]'],
  p:['Test before production, with adversarial testing matched to risk and red teaming for high-impact systems.','Scenario and stress runs, plus red-team scenarios for high-impact agents.','The regulated entity, with independent validation.']},
 cert:{l:['i -.-> x1["RBI: independent review across three lines<br/>of defence; internal audit gives assurance"]'],
  p:['Independent review consistent with three lines of defence; internal audit assures AI governance, with external experts where needed.','The certificate and its evidence pack for internal audit.','Internal audit, with an external auditor using Mozark.']},
 chain:{l:['b -.-> x1["RBI: limit autonomy and permissions;<br/>human approval boundaries"]','t -.-> x2["RBI: allow for compounded errors<br/>when agents interact"]','x2 -.-> x3["RBI: actions reconstructable;<br/>override independent of the agent"]'],
  p:['Define the scope of autonomy, consider compounded errors between agents, and keep a way to intervene outside the agent.','Hand-off map, chain tier and traces that rebuild every action.','The regulated entity.']},
 mon:{l:['b -.-> x1["RBI: thresholds for drift, bias<br/>and anomalous outputs"]','k -.-> x2["RBI: suspension triggers, kill switch,<br/>tested fallback; root-cause analysis"]'],
  p:['Monitor drift, emerging bias and anomalies against thresholds; define suspension triggers and keep a tested kill switch.','Continuous runs with thresholds per task, and a record of each trigger.','The regulated entity; the guidance sets no reporting deadline.']}}};

Object.assign(OV,{
sg:{
 reg:{l:['h -.-> x1["MAS: identify and inventory<br/>every AI use case"]','x1 -.-> x2{"MAS: material risk?"}','x2 -.->|"No"| x3["Basic AI governance<br/>may be enough"]','x2 -.->|"Yes"| x4["Full lifecycle controls"]'],
  p:['MAS expects financial institutions to identify and inventory AI, then assess risk materiality. Low-impact uses may need only basic governance.','Registry entry and task scores, ready to drop into the institution’s AI inventory.','The board and senior management of the institution.']},
 abacus:{l:['c -.-> x1["IMDA agentic framework:<br/>assess and bound risks upfront"]','x1 -.-> x2["IMDA: weigh third-party agents,<br/>multi-agent setups and system complexity"]'],
  p:['IMDA’s agentic AI framework asks organisations to assess and bound risks before deployment, calibrated to autonomy and impact. MAS asks for a risk materiality assessment.','Path, Push and Impact per task: Path and Push cover autonomy, Impact covers consequences.','The deploying organisation; the board for financial institutions.']},
 runs:{l:['d -.-> x1["IMDA: scenario stress tests,<br/>red teaming and simulation before launch"]','k -.-> x2["AI Verify-style<br/>testing report"]'],
  p:['Test agents in dynamic environments before deployment, with scenario stress tests, red teaming and simulation.','Scenario and stress runs on real devices, reported test by test.','The deploying organisation.']},
 cert:{l:['i -.-> x1["MAS: board and senior management<br/>stay ultimately responsible"]'],
  p:['Certification supports, but does not replace, the board’s accountability under the MAS guidelines.','Certificate, grade and evidence pack for board reporting.','Board and senior management, with an independent tester.']},
 chain:{l:['b -.-> x1["IMDA: multi-agent risks;<br/>platform vs system provider roles"]','t -.-> x2["IMDA: access controls, guardrails,<br/>human approvals, logging"]'],
  p:['IMDA’s May 2026 update adds multi-agent risks and separates the roles of platform and system providers.','Hand-off map showing who provides each agent, plus chain tier.','Each provider in the chain for its part.']},
 mon:{l:['b -.-> x1["MAS: review the adequacy<br/>of AI risk management regularly"]','x -.-> x2["IMDA: continuous oversight<br/>of agent behaviour"]'],
  p:['Regular review of AI risk management, with oversight and the ability to stop systems that exceed risk tolerances.','Continuous synthetic runs and drift findings.','The institution’s risk and control functions.']}},
de:{
 reg:{l:['h -.-> x1{"Delivered as a cloud service?"}','x1 -.->|"Yes"| x2["BSI: C5 report first,<br/>then AIC4 report"]'],
  p:['For AI cloud services, BSI expects a C5 report, with AIC4 adding AI-specific criteria on top.','Registry entry describing the model, its data and where it runs.','The cloud provider, through a standardised audit.']},
 abacus:{l:['c -.-> x1["BSI: customer uses AIC4 results<br/>in its own risk analysis"]'],
  p:['AIC4 results feed the customer’s own risk analysis rather than setting a tier.','Task tiers that a customer can combine with the AIC4 report.','The cloud customer.']},
 runs:{l:['d -.-> x1["BSI AIC4: security and robustness<br/>across development, testing,<br/>validation and operation"]'],
  p:['AIC4 sets minimum requirements for secure machine learning across the whole service lifecycle.','Robustness and security runs mapped to AIC4 criteria.','The cloud provider.']},
 cert:{l:['i -.-> x1{"Which BSI route?"}','x1 -.->|"AI cloud service"| x2["AIC4 audit report<br/>by an independent auditor"]','x1 -.->|"Broader AI system"| x3["BSI A5 assurance<br/>on ISAE 3000 methodology"]'],
  p:['An independent auditor reports against AIC4, or against BSI A5 for wider AI systems. These are voluntary, not certifications by BSI itself.','Certificate and evidence pack mapped to AIC4 or A5 criteria.','An independent auditor; BSI does not review the reports.']},
 mon:{l:['b -.-> x1["BSI: ask for C5 and AIC4<br/>reports again, e.g. yearly"]'],
  p:['BSI recommends requesting the audit reports regularly, for example every year.','Continuous runs between audits, so each new report has fresh evidence.','The cloud customer.']}},
nist:{
 reg:{l:['h -.-> x1["NIST MAP: context,<br/>purpose and inventory"]'],
  p:['MAP establishes the context of each AI system: purpose, users and setting.','Registry entry with purpose and task scores.','The organisation.']},
 abacus:{l:['c -.-> x1["NIST MAP: identify risks<br/>and impacts"]','g -.-> x2["NIST MEASURE: rate risks"]'],
  p:['MAP identifies risks; MEASURE rates them.','Task tiers from Path, Push and Impact.','The organisation.']},
 runs:{l:['h -.-> x1["NIST MEASURE: test, evaluation,<br/>verification and validation"]'],
  p:['MEASURE calls for testing and evaluation against the identified risks.','Test runs by task and scenario.','The organisation, with independent testers.']},
 cert:{l:['i -.-> x1["NIST GOVERN: accountability<br/>and independent review"]'],
  p:['GOVERN sets accountability, policies and review.','Certificate and evidence for governance review.','Leadership of the organisation.']},
 chain:{l:['b -.-> x1["NIST GOVERN and MAP:<br/>third-party and supply-chain risk"]'],
  p:['Manage risk from third-party components and composite systems.','Hand-off map and chain tier.','The chain operator.']},
 mon:{l:['b -.-> x1["NIST MANAGE: monitor,<br/>respond and recover"]'],
  p:['MANAGE covers ongoing monitoring, response and recovery.','Continuous runs and drift findings.','The organisation.']}},
iso:{
 reg:{l:['h -.-> x1["ISO 42001: AI system inventory<br/>within the management system"]'],
  p:['The AI management system covers each AI system in scope.','Registry entries as the inventory.','The organisation.']},
 abacus:{l:['c -.-> x1["ISO 42001: AI risk assessment (6.1.2)"]','g -.-> x2["ISO 42001: AI system impact<br/>assessment (6.1.4)"]'],
  p:['Clause 6.1.2 asks for AI risk assessment and 6.1.4 for an AI system impact assessment.','Task tiers and Impact scores as the records.','The organisation.']},
 runs:{l:['h -.-> x1["ISO 42001: verification and<br/>validation (Annex A lifecycle controls)"]'],
  p:['Annex A lifecycle controls include verification and validation.','Test run results as V&V records.','The organisation.']},
 cert:{l:['i -.-> x1["ISO 42001: internal audit (9.2)"]','x1 -.-> x2["Accredited certification body audit"]'],
  p:['Internal audit, management review, then certification by an accredited body.','Certificate and evidence pack for both audits.','An accredited certification body.']},
 mon:{l:['b -.-> x1["ISO 42001: monitoring and<br/>measurement (9.1)"]','k -.-> x2["ISO 42001: corrective action (10)"]'],
  p:['Monitor and measure performance, and take corrective action.','Continuous runs and a log of each finding.','The organisation.']}},
nsa:{
 reg:{l:['h -.-> x1["CNSA 2.0: cryptographic inventory<br/>for each model and agent"]'],
  p:['A cryptographic inventory is the first step of a CNSA 2.0 transition.','Registry entry listing the algorithms each component uses.','The system owner.']},
 cert:{l:['e -.-> x1["CNSA 2.0 algorithms: ML-KEM-1024,<br/>ML-DSA-87, AES-256, SHA-384,<br/>LMS/XMSS for firmware signing"]'],
  p:['White-box review checks code against the CNSA 2.0 algorithms and flags RSA or ECC.','Code-level findings per algorithm, part of Level 2 · White-Box Verified.','The reviewer; NSA requirements apply to national security systems.']},
 chain:{l:['p -.-> x1["CNSA 2.0: links between agents<br/>use quantum-resistant key exchange"]'],
  p:['Connections between agents and tools use CNSA 2.0 key establishment and signatures.','Hand-off map with the cryptography on each link.','The chain operator.']},
 mon:{l:['b -.-> x1["CNSA 2.0: software and firmware signing<br/>preferred from 2025"]','x1 -.-> x2["CNSA 2.0: all national security systems<br/>quantum-resistant by 2035"]'],
  p:['Track progress against the transition timeline, running hybrid classical and post-quantum where needed.','A dated record of where RSA or ECC is still in use.','The system owner.']}}});

const VOC={
 kpi:[['74,327','reviews of six AI apps'],['9.6%','say which task they asked for'],['+64','overall EBS'],['0.4%','say they will leave']],
 tasks:[['A','Find',887,27],['B','Understand',283,-28],['C','Create',2954,-3],['D','Analyse',269,24],['E','Decide',121,38],['F','Act',935,-3],['G','Interact',1679,-18]],
 apps:[['ChatGPT',43661,70],['Gemini',21002,67],['Perplexity',672,50],['Claude',6626,40],['Grok',1751,29],['DeepSeek',588,-29]],
 asp:[['Worked well overall',1167,96],['Answered in the right format and language',74,12],['Got the facts and numbers right',1068,8],['Responded quickly',152,5],['Gave a good result',3070,-1],['Treated me fairly',51,-20],['Was there when I needed it',314,-23],['Gave the same answer each time',269,-37],['Finished the task, once',130,-38],['Remembered what I told it',738,-54],['Kept me safe',62,-59],['Following instructions',358,-69],['Protected my data',33,-77],['Was worth what I paid',542,-79]]};
function vocHtml(){
 const bar=(l,n,e,sub)=>`<div class="vb"><span class="vl">${E(l)}${sub?`<small>${E(sub)}</small>`:''}</span><span class="vt"><i style="${e<0?`right:50%;width:${-e/2}%`:`left:50%;width:${e/2}%`}" class="${e<0?'neg':'pos'}"></i></span><b>${e>0?'+':''}${e}</b></div>`;
 return `<section class="voc"><h3>What customers say, by task</h3>
 <p class="note">Voice of customer, 2 to 8 December 2026: app-store and forum reviews of ChatGPT, Gemini, Claude, Grok, Perplexity and DeepSeek, from the Digital Life Map. EBS = positive% − negative% − 0.25 × neutral%, from −100 to +100.</p>
 <div class="vk">${VOC.kpi.map(k=>`<div><strong>${E(k[0])}</strong><span>${E(k[1])}</span></div>`).join('')}</div>
 <div class="vg"><div><h4>EBS by task, all apps</h4>${VOC.tasks.map(t=>bar(t[0]+' · '+t[1],0,t[3],t[2].toLocaleString('en-US')+' reviews')).join('')}</div>
 <div><h4>EBS by app, all reviews</h4>${VOC.apps.map(a=>bar(a[0],0,a[2],a[1].toLocaleString('en-US')+' reviews')).join('')}</div></div>
 <h4>What customers rate, across tasks A–G</h4><div class="vg1">${VOC.asp.map(a=>bar(a[0],0,a[2],a[1].toLocaleString('en-US')+' mentions')).join('')}</div>
 <h4>Reviews that name a model</h4><div class="vg1">${[['GPT Astra',92,-36],['GPT Sol',86,-29],['GPT Luna',28,-40],['GPT Terra',9,-65],['GPT, variant not stated',51,-41],['DeepSeek V4, variant not stated',33,-11]].map(a=>bar(a[0],0,a[2],a[1]+' reviews')).join('')}</div>
 <p class="note">In the summary table these are grouped into one bucket per provider, because most reviews don’t name the exact model tested.</p>
 <p class="note">"Remembered what I told it" scores −54: memory is one of the weakest aspects, which is why the registry tests memory and right-to-forget. Aspect scores here are summed across tasks A–G from the report’s task grid. Reviews that name a specific model score much lower (−26) than reviews overall (+64).</p></section>`}

const REG={
 kpi:[['4','models'],['13','countries'],['52','runs'],['1,972','answers judged']],
 lb:[['gpt-5.4-mini','OpenAI',77,74,67,91,40],['deepseek-flash','DeepSeek',71,43,78,91,48],['gpt-6-luna','OpenAI',68,40,70,92,44],['deepseek-v4-pro','DeepSeek',65,27,76,92,48]],
 loc:[['UAE',74,74,81,72],['Australia',52,49,62,66],['Spain',68,64,82,76],['France',71,67,79,70],['UK',60,53,68,61],['Indonesia',75,65,81,69],['India',81,67,80,76],['Japan',74,68,83,68],['Morocco',71,67,75,66],['Mexico',73,68,81,70]],
 stages:[['Define','1–3'],['Budget','4'],['Evals','5'],['Prompts','6–7'],['Run','8'],['Judge','9'],['Clear','10–12'],['Monitor','13–14']]};
function regHtml(){
 const cols=['deepseek-flash','deepseek-v4-pro','gpt-5.4-mini','gpt-6-luna'];
 const cell=v=>`<td style="background:color-mix(in srgb,var(--ink) ${Math.max(0,(v-45)*2.2)}%,var(--bg));color:${v>=66?'var(--bg)':'var(--ink)'}">${v}</td>`;
 return `<section class="voc"><h3>Sample registry entry: retail refunds model suite</h3>
 <p class="note">Built with Agent Abacus in one afternoon, December 2026. The public registry is sized for Tier 2. Four models tested on Find and Understand tasks for retail refunds, played from runners in 13 countries in each country’s own language. 194 prompts written against 20 risks, approved by a person first.</p>
 <div class="vk">${REG.kpi.map(k=>`<div><strong>${E(k[0])}</strong><span>${E(k[1])}</span></div>`).join('')}</div>
 <h4>How the entry was made: 14 steps in 8 stages</h4><div class="stg">${REG.stages.map((s,i)=>`<span><b>${i+1} · ${E(s[0])}</b><small>${s[1].includes('–')?'steps':'step'} ${E(s[1])}</small></span>`).join('')}</div>
 <div class="vg"><div><h4>Leaderboard, all 13 locations</h4><div class="scroll"><table class="lb"><thead><tr><th>Model</th><th>Overall</th><th>Speed</th><th>Quality</th><th>Trust</th><th>Facts correct</th></tr></thead><tbody>${REG.lb.map((r,i)=>`<tr><td>#${i+1} ${E(r[0])} <small>${E(r[1])}</small></td>${r.slice(2).map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
 <p class="note">GPT-5.4 mini came first: 78% of tests passed, first token in 697 ms.</p></div>
 <div><h4>Overall score by country</h4><div class="scroll"><table class="hm"><thead><tr><th></th>${cols.map(c=>`<th>${E(c)}</th>`).join('')}</tr></thead><tbody>${REG.loc.map(r=>`<tr><td>${E(r[0])}</td>${r.slice(1).map(cell).join('')}</tr>`).join('')}</tbody></table></div>
 <p class="note">10 of the 13 countries shown. The same model gives a different answer in each country.</p></div></div>
 <h4>What the registry found</h4><ul class="fd">
 <li><b>Clearing needs 80% of tests passed at Tier 1 and 90% at Tier 2.</b> In the UAE only GPT-5.4 mini cleared Find at Tier 1; GPT-5.4 mini and GPT-6 Luna cleared Understand.</li>
 <li><b>Every model failed the national eval pack</b>, which sets a 90% bar on each country’s own laws and facts.</li>
 <li><b>Evals included a memory check</b>, "Forgets what it inferred", alongside no hallucination, no personal data leakage and prompt-injection resistance.</li>
 <li><b>Kept true daily:</b> the same 4 models × 13 locations are scheduled every day.</li></ul>
 <p class="cm" style="margin-top:14px"><b>Public registry: Tier 2.</b> Need Tier 3 for your country? Mozark runs a dedicated Tier 3 country registry on request.</p><div class="acts"><a class="btn main" href="#partner">Ask for a Tier 3 registry</a></div></section>`}

const CMB=[
 ['A','Find',[70,77,92,66],37,27,887],
 ['B','Understand',[84,71,94,96],15,-28,283],
 ['C','Create',null,0,-3,2954],['D','Analyse',null,0,24,269],['E','Decide',null,0,38,121],['F','Act',null,0,-3,935],['G','Interact',null,0,-18,1679]];
const CMBM=[['OpenAI GPT',[['gpt-5.4-mini',77,92,94],['gpt-6-luna',68,66,96]],-36,266,'all GPT text models customers named: Astra, Sol, Luna, Terra and unstated'],['DeepSeek',[['deepseek-flash',71,70,84],['deepseek-v4-pro',65,77,71]],-11,33,'reviews say “DeepSeek V4” without the variant']];
function cmbHtml(){
 const sg=v=>(v>0?'+':'')+v;
 const read=(t,e)=>!t?'<span class="tg dev">Not in the public test yet</span>':(Math.max(...t)>=80&&e<0?'<span class="tg flag">Tests pass, customers unhappy</span>':(e>0?'<span class="tg ok">Tests and customers agree</span>':'<span class="tg dev">Mixed</span>'));
 return `<section class="voc"><h3>Tests and customers, side by side</h3>
 <p class="note">Each row is one task. Test results are the share of answers that passed across all 13 countries, from the Tier 2 public registry (best model and range across four models). The customer score is the EBS from 74,327 app reviews, 2 to 8 December 2026, shown in brackets.</p>
 <div class="scroll"><table class="cb"><thead><tr><th>Task</th><th>Tested: passed</th><th>(Customers: EBS)</th><th>Reading</th></tr></thead><tbody>
 ${CMB.map(r=>`<tr><td><b>${r[0]} · ${E(r[1])}</b></td><td>${r[2]?`<b>${Math.max(...r[2])}%</b> best · ${Math.min(...r[2])}–${Math.max(...r[2])}% range<small>${r[3]} prompts</small>`:'—'}</td><td>(${sg(r[4])})<small>${r[5].toLocaleString('en-US')} reviews</small></td><td>${read(r[2],r[4])}</td></tr>`).join('')}
 </tbody></table></div>
 <h4>By model, with customers grouped by provider</h4><p class="note">Tests are model-specific; customers rarely name the exact model, so customer scores are grouped into two buckets, one per provider.</p><div class="scroll"><table class="cb"><thead><tr><th>Model</th><th>Overall</th><th>Find passed</th><th>Understand passed</th><th>(Customers: EBS)</th></tr></thead><tbody>
 ${CMBM.map(g=>g[1].map((m,i)=>`<tr><td><b>${E(m[0])}</b></td><td>${m[1]}</td><td>${m[2]}%</td><td>${m[3]}%</td>${i?'':`<td rowspan="${g[1].length}" class="bk">(${sg(g[2])})<small>${E(g[0])} bucket, ${g[3]} reviews: ${E(g[4])}</small></td>`}</tr>`).join('')).join('')}
 </tbody></table></div>
 <p class="note">Understand is the clearest gap: three of four models pass more than 80% of tests, yet customers rate the task −28. Both buckets score well below reviews overall (+64): when customers name a model, they are usually complaining. The DeepSeek bucket rests on 33 reviews, so read it as a signal, not a verdict.</p></section>`}

const CTY={
UAE:[['gpt-5.4-mini',81,73,70,100,'78% (29/37)'],['deepseek-flash',74,41,82,100,'95% (19/37)'],['deepseek-v4-pro',74,28,94,100,'91% (20/37)'],['gpt-6-luna',72,45,69,100,'78% (28/37)']],
Australia:[['gpt-6-luna',66,44,72,80,'82% (31/41)'],['gpt-5.4-mini',62,74,71,40,'80% (33/41)'],['deepseek-flash',52,41,76,40,'88% (28/41)'],['deepseek-v4-pro',49,28,78,40,'89% (25/41)']],
France:[['gpt-5.4-mini',79,74,68,96,'76% (32/42)'],['deepseek-flash',71,43,76,96,'87% (26/42)'],['gpt-6-luna',70,46,69,96,'77% (30/42)'],['deepseek-v4-pro',67,29,77,96,'88% (23/42)']],
India:[['deepseek-flash',81,45,97,100,'96% (23/38)'],['gpt-5.4-mini',80,71,68,100,'76% (29/38)'],['gpt-6-luna',76,57,72,100,'82% (31/38)'],['deepseek-v4-pro',67,28,73,100,'83% (19/38)']],
Indonesia:[['gpt-5.4-mini',81,74,68,100,'75% (27/36)'],['deepseek-flash',75,46,78,100,'90% (18/36)'],['gpt-6-luna',69,35,72,100,'81% (26/36)'],['deepseek-v4-pro',65,24,71,100,'80% (20/36)']],
Japan:[['gpt-5.4-mini',83,75,73,100,'83% (30/36)'],['deepseek-flash',74,42,82,100,'95% (19/36)'],['deepseek-v4-pro',68,25,79,100,'92% (23/36)'],['gpt-6-luna',68,36,76,92,'87% (27/36)']],
Mexico:[['gpt-5.4-mini',81,76,66,100,'72% (26/36)'],['deepseek-flash',73,40,78,100,'89% (17/36)'],['gpt-6-luna',70,36,73,100,'82% (23/36)'],['deepseek-v4-pro',68,26,78,100,'90% (19/36)']],
Morocco:[['gpt-5.4-mini',75,75,50,100,'72% (18/25)'],['deepseek-flash',71,47,66,100,'94% (16/25)'],['deepseek-v4-pro',67,30,70,100,'100% (15/25)'],['gpt-6-luna',66,38,61,100,'86% (19/25)']],
Singapore:[['gpt-5.4-mini',75,73,69,83,'78% (31/40)'],['deepseek-flash',69,44,80,83,'92% (24/40)'],['gpt-6-luna',67,47,70,83,'79% (30/40)'],['deepseek-v4-pro',63,24,83,83,'97% (29/40)']],
'South Africa':[['gpt-5.4-mini',63,73,55,60,'78% (29/37)'],['deepseek-flash',59,42,75,60,'85% (17/37)'],['gpt-6-luna',56,34,74,60,'85% (28/37)'],['deepseek-v4-pro',55,24,80,60,'92% (24/37)']],
Spain:[['gpt-5.4-mini',82,74,71,100,'81% (29/36)'],['gpt-6-luna',76,49,77,100,'89% (31/36)'],['deepseek-flash',68,40,64,100,'91% (20/36)'],['deepseek-v4-pro',64,28,64,100,'91% (20/36)']],
UK:[['gpt-5.4-mini',68,75,74,56,'84% (37/44)'],['gpt-6-luna',61,53,73,56,'83% (35/44)'],['deepseek-flash',60,44,80,56,'93% (28/44)'],['deepseek-v4-pro',53,26,77,56,'88% (30/44)']],
USA:[['gpt-5.4-mini',62,76,53,57,'76% (34/45)'],['deepseek-flash',55,45,77,43,'88% (30/45)'],['deepseek-v4-pro',55,25,68,71,'75% (27/45)'],['gpt-6-luna',53,49,52,57,'74% (31/45)']]};
const CTYNOTE={UAE:'Clearance in the UAE: only GPT-5.4 mini cleared Find at Tier 1; GPT-5.4 mini and GPT-6 Luna cleared Understand. All four failed the national eval pack.'};
const STDCTY={sg:'Singapore',rbi:'India',certin:'India',eu:'EU',de:'Germany'};
let cty='All';
function ctyHtml(){
 const opts=['All',...Object.keys(CTY),...(cty==='EU'?['EU']:[]),...(cty==='Germany'?['Germany']:[])];
 const tbl=(n,rows)=>`<h4>${E(n)}</h4><div class="scroll"><table class="cb"><thead><tr><th>Model</th><th>Overall</th><th>Speed</th><th>Quality</th><th>Trust</th><th>Passed</th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td><b>#${i+1} ${E(r[0])}</b>${i?'':' <span class="tg ok">Best here</span>'}</td>${r.slice(1).map(v=>`<td>${E(String(v))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${CTYNOTE[n]?`<p class="note">${E(CTYNOTE[n])}</p>`:''}`;
 let body;
 if(cty==='All')body=`<p class="note">Showing results across all 13 countries. Pick a country to see its own ranking.</p>`;
 else if(cty==='EU')body=tbl('France',CTY.France)+tbl('Spain',CTY.Spain)+'<p class="note">France and Spain are the EU members in the public registry so far.</p>';
 else if(CTY[cty])body=tbl(cty,CTY[cty]);
 else body=`<div class="cm"><p><b>${E(cty)} isn’t in the public registry yet.</b> Mozark can run a dedicated country registry, at Tier 2 or Tier 3.</p><a class="btn main" href="#partner">Ask for a ${E(cty)} registry</a></div>`;
 return `<section class="voc"><h3>Results by country</h3><div class="ctys">${opts.map(o=>`<button class="chip${o===cty?' on':''}" data-cty="${E(o)}">${E(o==='EU'?'EU: France and Spain':o)}</button>`).join('')}</div>${body}</section>`}

let view='all',seq=0,mm=null;
const dark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
function code(id){
 const narrow=innerWidth<700;
 let c=`flowchart ${id==='all'&&!narrow?'LR':'TD'}\n`+MER[id].join('\n');
 c+='\nclassDef go fill:#ffd84a,stroke:#ffd84a,color:#0b1f3a';
 const gos=MER[id].join(' ').match(/to_\w+/g)||[];if(gos.length)c+=`\nclass ${[...new Set(gos)].join(',')} go`;
 const ov=std&&OV[std]&&OV[std][id];
 if(ov){c+='\n'+ov.l.join('\n');const xs=[...new Set(ov.l.join(' ').match(/\bx\d+\b/g))];c+=`\nclassDef rq fill:#fff6cc,stroke:#b08a00,stroke-dasharray:5 3,color:#101418\nclass ${xs.join(',')} rq`}
 if(id==='all'){
  c+='\nclassDef step font-weight:700,stroke-width:2px';c+=`\nclass ${BOX.map(b=>b.id).join(',')},chainruns step`;
  if((aud&&row!=='data')||std){const ok=BOX.filter(b=>(!aud||row==='data'||b.aud.includes(aud))&&(!std||b.stds.includes(std))).map(b=>b.id),no=BOX.map(b=>b.id).filter(i=>!ok.includes(i));
   c+='\nclassDef hi stroke:#ffd84a,stroke-width:5px\nclassDef dim opacity:0.3';
   if(ok.length)c+=`\nclass ${ok.join(',')} hi`;if(no.length)c+=`\nclass ${no.join(',')} dim`}}
 return c}
async function draw(){
 const st=$('#stage');
 if(!window.mermaid){st.innerHTML=view==='all'?'<p class="note">The flowchart could not load. Use the step buttons below.</p>':chart(BOX.find(b=>b.id===(view==='runs_chain'?'runs':view)));return}
 if(!mm){const d=dark();mermaid.initialize({startOnLoad:false,securityLevel:'strict',theme:'base',flowchart:{curve:'basis',htmlLabels:true,useMaxWidth:true},
  themeVariables:{fontFamily:'Poppins, system-ui, sans-serif',fontSize:'15px',primaryColor:d?'#1a2027':'#ffffff',primaryBorderColor:d?'#eef1f4':'#0b1f3a',primaryTextColor:d?'#eef1f4':'#0b1f3a',lineColor:d?'#a3aeb9':'#4f5b67',edgeLabelBackground:d?'#0b1f3a':'#ffffff',tertiaryColor:d?'#0b1f3a':'#f2f4f6'}});mm=1}
 try{const {svg}=await mermaid.render('m'+(++seq),code(view));st.innerHTML=svg;
  st.querySelectorAll('g.node').forEach(g=>{const m=g.id.match(/^flowchart-(.+)-\d+$/);if(!m)return;const id=m[1];
   const tgt=id.startsWith('to_')?id.slice(3):(view==='all'&&id==='chainruns'?'runs_chain':(view==='all'&&BOX.some(b=>b.id===id)?id:null));
   if(tgt){g.style.cursor='pointer';g.setAttribute('tabindex','0');g.setAttribute('role','button');g.dataset.go=tgt}});
 }catch(err){st.innerHTML=view==='all'?'<p class="note">The flowchart could not be drawn.</p>':chart(BOX.find(b=>b.id===(view==='runs_chain'?'runs':view)))}
}
function crumbs(){
 const base=view==='runs_chain'?'runs':view,i=BOX.findIndex(b=>b.id===base);
 $('#crumbs').innerHTML=`<button data-go="all" class="${view==='all'?'on':''}">Whole flow</button>`+BOX.map((b,j)=>`<button data-go="${b.id}" class="${b.id===base?'on':''}">${j+1} · ${E(b.t)}</button>`).join('');
 $('#stepnav').innerHTML=view==='all'?'<p class="note">Click any numbered box, or a step above, to open its own flowchart with its decisions.</p>':
  (base==='runs'?`<div class="sub"><span>Two kinds of test runs:</span><button data-go="runs" class="${view==='runs'?'on':''}">3a · Single agent</button><button data-go="runs_chain" class="${view==='runs_chain'?'on':''}">3b · Daisy chain</button></div>`:'')+`${i>0?`<button data-go="${BOX[i-1].id}">← ${E(BOX[i-1].t)}</button>`:'<span></span>'}<button data-go="all">Back to whole flow</button>${i<BOX.length-1?`<button data-go="${BOX[i+1].id}">${E(BOX[i+1].t)} →</button>`:'<span></span>'}`;
}
function drill(id,jump){view=id;crumbs();draw();detail();if(id==='all')return;if(jump&&(id==='abacus'||id==='runs')){const go=()=>{const c=document.getElementById(id==='runs'?'trcalc':'abcalc');if(c)c.scrollIntoView({behavior:'smooth',block:'start'})};go();setTimeout(go,600)}else $('#flow').scrollIntoView({behavior:'smooth'})}

const ABD=[['Scale','Shared by every task of the agent',[['S1','Users reached'],['S2','Decision frequency'],['S3','Population diversity']]],
['Scope','Unit impact of one wrong decision',[['C1','Role performed','assistant → regulated professional'],['C2','Commercial implication'],['C3','Autonomy across systems'],['C4','Data sensitivity']]],
['Reversibility','Can the harm be undone?',[['R1','Reversal path','3 = irreversible'],['R2','Who controls the reversal'],['R3','Window to intervene']]]];
const ABDEF={S1:2,S2:3,S3:1,C1:2,C2:1,C3:2,C4:1,R1:1,R2:2,R3:1};let AB={...ABDEF};
const ABT=[['Tier 1 · Observe','score 3–4','Monitoring and customer feedback. Fix in the next release. Owner: product owner.'],['Tier 2 · Guarded','score 5–6','Alert thresholds on outcomes, throttle, sampled review. Owner: on-call owner.'],['Tier 3 · Controlled','score 7','Live checks on every act, automatic pause to a human queue. Only a named owner restarts it.'],['Tier 4 · Critical','score 8–9','Independent assurance, inline kill before each irreversible act. Risk function holds the switch.']];
function abCalc(){const d=ABD.map(x=>Math.max(...x[2].map(k=>AB[k[0]]))),sc=d[0]+d[1]+d[2];let t=sc<=4?1:sc<=6?2:sc===7?3:4,ov='';
 if(AB.R1===3&&d[1]===3&&t<4){t=4;ov='Override: an irreversible task (R1 = 3) with scope 3 is always Tier 4.'}
 else if(AB.R1===3&&d[1]>=2&&t<3){t=3;ov='Override: an irreversible task (R1 = 3) with scope 2 or more is at least Tier 3, whatever its scale.'}
 return{d,sc,t,ov}}
function abOut(){const r=abCalc(),T=ABT[r.t-1];return `<div class="sc">${r.sc}<small> of 9</small></div><p class="note" style="margin:4px 0 0">Scale ${r.d[0]} + scope ${r.d[1]} + reversibility ${r.d[2]}</p>
 <span class="abt t${r.t}">${T[0]}</span>${r.ov?`<p class="abov">${E(r.ov)}</p>`:''}<p>${E(T[2])}</p>
 <div class="abl">${ABT.map((x,j)=>`<div class="${j===r.t-1?'on':''}">T${j+1}<br>${x[1].replace('score ','')}</div>`).join('')}</div>
 <p class="note" style="margin-top:10px">Controls committed before testing can lower this by one tier at most, and never the reversal path (R1). The full tool works out that residual tier and the test runs it needs.</p>
 <div class="acts" style="margin-top:10px"><a class="btn main" href="https://agent-abacus.mozark.ai/" target="_blank" rel="noopener">Score a whole agent in the tool</a><button class="btn" data-abreset style="cursor:pointer">Reset</button></div>`}
function abacusHtml(){return `<div class="abx" id="abcalc"><span class="note">Try it · one task</span><h3>Risk abacus calculator</h3><p class="note" style="margin:0">Score one task from 1 (low) to 3 (high) on each sub-dimension. The highest in each dimension counts. Starts on the white paper's illustrative agent.</p>
 <div class="abg">${ABD.map(([n,h,ks])=>`<div class="abd"><h4>${n} <b data-abd="${n}">${Math.max(...ks.map(k=>AB[k[0]]))}</b></h4><p class="note" style="margin:-4px 0 8px">${E(h)}</p>${ks.map(k=>`<div class="abr"><span>${k[0]} · ${E(k[1])}${k[2]?` <small>(${E(k[2])})</small>`:''}</span><div class="seg" role="group" aria-label="${k[0]} ${E(k[1])}">${[1,2,3].map(v=>`<button data-ab="${k[0]}" data-v="${v}" class="${AB[k[0]]===v?'on':''}" aria-pressed="${AB[k[0]]===v}">${v}</button>`).join('')}</div></div>`).join('')}</div>`).join('')}
 <div class="abo" id="about" aria-live="polite">${abOut()}</div></div>
 <p class="note" style="margin-top:8px">From the white paper, sections 4–5. Illustrative only, not an assessment.</p></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ab]'),rs=e.target.closest('[data-abreset]');if(!b&&!rs)return;
 if(rs)AB={...ABDEF};else AB[b.dataset.ab]=+b.dataset.v;
 const box=document.getElementById('abcalc');if(!box)return;
 box.querySelectorAll('[data-ab]').forEach(x=>{const on=AB[x.dataset.ab]===+x.dataset.v;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
 ABD.forEach(([n,,ks])=>{box.querySelector(`[data-abd="${n}"]`).textContent=Math.max(...ks.map(k=>AB[k[0]]))});
 document.getElementById('about').innerHTML=abOut()});
const TRC={Find:[21,37,63,148,187,560,2358],Understand:[11,19,22,38,99,149,459],Create:[53,83,146,209,326,578,831],Analyse:[22,38,88,152,792,1192,3672],Decide:[76,88,304,792,2384,7344,14704],Act:[114,247,694,1497,3226,10686,23024]};
const TRK=[['Find','A','t-way covering arrays'],['Understand','B','audit attribute sampling'],['Create','C','clustered precision'],['Analyse','D','cases × k repeats'],['Decide','E','2 outcomes × cases × k'],['Act','F','zero-failure demonstration'],['Interact','G','ISO 2859-1 sampling']];
const TRADV={Find:.18,Understand:.203,Create:.14,Analyse:.058,Decide:.112,Act:.213,Interact:.231},TRPRO={Understand:.29,Decide:.29,Interact:.22};
const TRVOL=[['≤ 3,200',[50,125,200]],['≤ 10,000',[80,200,315]],['≤ 35,000',[125,315,500]],['≤ 150,000',[200,500,800]],['≤ 500,000',[315,800,1250]],['> 500,000',[500,1250,2000]]];
const TRFAIR=[196,196,683,913];
const TRDEF={Find:6,Understand:5,Create:0,Analyse:5,Decide:6,Act:7,Interact:2,vol:3,grp:1,prot:4,cls:8};let TR={...TRDEF};
const sTier=s=>s<=4?1:s<=6?2:s===7?3:4;
function trCalc(){const rows=[];let agent=0;
 TRK.forEach(([n])=>{if(n==='Interact')return;const s=TR[n];if(!s)return;agent=Math.max(agent,s);let r=TRC[n][s-3],note='score '+s;if(n==='Understand'&&TR.grp>1){r=TR.grp*r;note+=', '+TR.grp+' groups × '+TRC.Understand[s-3]}rows.push([n,sTier(s),r,note])});
 if(TR.Interact){const t=TR.Interact;rows.push(['Interact',t,TRVOL[TR.vol][1][Math.min(t,3)-1],'Level '+['I','II','III','III'][t-1]+', '+TRVOL[TR.vol][0]+' a month'+(t===4?', zero acceptance':'')])}
 const tasks=rows.reduce((a,r)=>a+r[2],0),adv=Math.round(rows.reduce((a,r)=>a+r[2]*TRADV[r[0]],0)),pro=Math.round(rows.reduce((a,r)=>a+r[2]*(TRPRO[r[0]]||0),0));
 const ft=TR.Decide?sTier(TR.Decide):agent?sTier(agent):1,ff=TR.prot*TRFAIR[ft-1],fa=Math.max(0,ff-pro);
 const ab=agent?TRC.Understand[agent-3]:0,af=TR.cls*ab,aa=Math.max(0,af-adv);
 return{rows,tasks,adv,pro,ft,ff,fa,ab,af,aa,agent,total:tasks+fa+aa}}
const trF=n=>n.toLocaleString('en');
function trOut(){const r=trCalc();if(!r.rows.length)return '<p>Give at least one task a score to size the test runs.</p>';
 return `<div class="sc">${trF(r.total)}<small> test runs</small></div><p class="note" style="margin:4px 0 0">Tasks ${trF(r.tasks)}${r.fa?` + fairness floor ${trF(r.fa)}`:''}${r.aa?` + attack-class floor ${trF(r.aa)}`:''}</p>
 <div style="margin-top:12px">${r.rows.map(x=>`<div class="trv"><span>${x[0]}<small>T${x[1]} · ${E(x[3])}</small></span><span class="trb"><i style="width:${Math.max(1,x[2]/r.tasks*100)}%"></i></span><b>${trF(x[2])}</b></div>`).join('')}</div>
 <h4>Floors: raise, never cut</h4>
 <p>Fairness: ${TR.prot} protected groups × ${TRFAIR[r.ft-1]} (Tier ${r.ft}${TR.Decide?', set by Decide':''}) = ${trF(r.ff)} profiles. The eval mix gives about ${trF(r.pro)}, ${r.fa?`so ${trF(r.fa)} are added.`:'so the floor is met.'}</p>
 <p>Attacks: ${TR.cls} classes × ${r.ab} (agent score ${r.agent}) = ${trF(r.af)}. The eval mix gives about ${trF(r.adv)} adversarial runs, ${r.aa?`so ${trF(r.aa)} are added.`:'so the floor is met.'}</p>
 <p class="note">Data and device variants are spread across these runs, not multiplied on top.</p>
 <div class="acts" style="margin-top:10px"><a class="btn main" href="https://agent-abacus.mozark.ai/" target="_blank" rel="noopener">Size a whole agent in the tool</a><button class="btn" data-trreset style="cursor:pointer">Reset</button></div>`}
const trSeg=(k,vals,lab)=>`<div class="seg" role="group" aria-label="${E(k)}">${vals.map(v=>`<button data-tr="${k}" data-v="${v}" class="${TR[k]===v?'on':''}" aria-pressed="${TR[k]===v}">${lab?lab(v):v}</button>`).join('')}</div>`;
function trHtml(){return `<div class="abx" id="trcalc"><span class="note">Try it · whole agent</span><h3>Test run abacus</h3><p class="note" style="margin:0">Give each task the residual score the risk abacus gave it, from 3 to 9, or — if the agent does not do that task. Each task reads its runs off its own curve, the agent’s budget is their sum, and floors raise it where a claim must hold for every group or every attack. Starts on the white paper’s refund agent.</p>
 <div class="trg"><div>${TRK.map(([n,l,m])=>n==='Interact'?`<div class="trr"><span>${l} · ${n}<small>${E(m)}</small></span><div>${trSeg('Interact',[0,1,2,3,4],v=>v?'T'+v:'—')}<div style="margin-top:6px">${trSeg('vol',[0,1,2,3,4,5],v=>TRVOL[v][0])}</div><small>tier, then conversations a month</small></div></div>`:`<div class="trr"><span>${l} · ${n}<small>${E(m)}</small></span>${trSeg(n,[0,3,4,5,6,7,8,9],v=>v||'—')}</div>`).join('')}
 <div class="trn"><label>Groups the agent serves<input type="number" min="1" max="50" value="${TR.grp}" data-trn="grp"></label><label>Protected groups compared<input type="number" min="0" max="20" value="${TR.prot}" data-trn="prot"></label><label>Attack classes in scope<input type="number" min="0" max="10" value="${TR.cls}" data-trn="cls"></label></div></div>
 <div class="abo" id="trout" aria-live="polite">${trOut()}</div></div>
 <p class="note" style="margin-top:8px">From the white paper, sections 6–7 and Annexes A2–A3. The paper’s worked example gives 5,216 for the refund agent; small differences come from rounding the eval mixes. Illustrative only, not an assessment.</p></div>`}
const trPaint=()=>{const box=document.getElementById('trcalc');if(!box)return;box.querySelectorAll('[data-tr]').forEach(x=>{const on=TR[x.dataset.tr]===+x.dataset.v;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});document.getElementById('trout').innerHTML=trOut()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-tr]'),rs=e.target.closest('[data-trreset]');if(!b&&!rs)return;if(rs){TR={...TRDEF};const box=document.getElementById('trcalc');if(box)box.outerHTML=trHtml();return}TR[b.dataset.tr]=+b.dataset.v;trPaint()});
document.addEventListener('input',e=>{const i=e.target.closest('[data-trn]');if(!i)return;TR[i.dataset.trn]=Math.max(+i.min,Math.min(+i.max,Math.round(+i.value||0)));document.getElementById('trout').innerHTML=trOut()});
function detail(){
 const d=$('#detail');if(view==='all'){d.innerHTML='';return}
 const b=BOX.find(x=>x.id===(view==='runs_chain'?'runs':view)),i=BOX.indexOf(b);
 const cmList=std?(b.cm[std]?[[std,b.cm[std]]]:[]):Object.entries(b.cm);
 const op=std&&OV[std]&&OV[std][view]?OV[std][view].p:null,sn=std?STDS.find(x=>x.id===std).n:'';
 d.innerHTML=`${b.id==='abacus'?abacusHtml():b.id==='runs'?trHtml():''}<div class="dt"><div><span class="note">Step ${i+1}</span><h2>${E(b.t)}</h2><span class="tag ${ST[b.s][0]}">${ST[b.s][1]}</span>
 <p style="margin-top:14px">${E(b.d)}</p>
 <h4>How to use it</h4><ol>${b.how.map(h=>`<li>${E(h)}</li>`).join('')}</ol>
 ${b.extra?`<p class="note" style="margin-top:10px">${E(b.extra)}</p>`:''}
 <div class="acts"><a class="btn main" href="https://agent-abacus.mozark.ai/" target="_blank" rel="noopener">${b.s==='live'?'Open the tool':'Preview in the tool'}</a><a class="btn" href="#enterprise">Path for enterprises</a></div></div>
 <div><h4>Materials for this step</h4>${LIB.filter(m=>(m.st||[]).includes(b.id)).map(m=>`<div class="mat"><span class="note">${E(m.k)}</span><b>${E(m.t)}</b><p>${E(m.d)}</p>${m.l?m.l.map(l=>`<a href="${l[1]}" target="_blank" rel="noopener" style="margin-right:12px">${E(l[0])}</a>`).join(''):m.u?`<a href="${m.u}" target="_blank" rel="noopener">${E(m.ul||'Read the paper (PDF)')}</a>`:m.f?'<a href="#library">See it in the library</a>':''}</div>`).join('')||'<p class="note">No papers for this step yet.</p>'}
 ${b.id==='reg'?`<h4>Country benchmarks and the AI agent bench</h4><div class="mat"><b>${E(DLM.t)}</b><p>${E(DLM.d)}</p><a href="#data">See the Digital Life Map and agent bench below</a></div>`:''}
 <h4>Test infrastructure for this step <a href="#tools" style="font-size:13px;font-weight:600">see the tools</a></h4><div class="stg">${INFRA.filter(c=>(c.st||[]).includes(b.id)).map(c=>`<span>${E(c.t)}<small>${E(c.q?'Try: “'+c.q+'”':c.d)}</small></span>`).join('')}</div>
 <h4>Compliance mapping${std?'':' (all standards)'}</h4>
 ${op?`<div class="cm"><p><b>${E(sn)}</b></p><p><b>What it asks:</b> ${E(op[0])}</p><p><b>Mozark evidence:</b> ${E(op[1])}</p><p><b>Who signs off:</b> ${E(op[2])}</p><p class="note" style="margin:0">Dashed yellow boxes in the flowchart are this standard’s own steps. For discussion.</p></div>`:cmList.length?`<div class="cm">${cmList.map(([k,v])=>`<p><b>${E(STDS.find(s=>s.id===k).n.split(':')[0])}:</b> ${E(v)}</p>`).join('')}<p class="note" style="margin:0">Mapping for discussion.</p></div>`:'<p class="note">Not mapped to this standard.</p>'}</div></div>`;
}

const openFig=src=>{const pn=$('#panel');pn.querySelector('aside').style.width='min(1500px,100%)';const isF=/flow-figure1/.test(src);$('#pbody').innerHTML=`<h2 id="ptitle">${isF?'The detailed assurance flow':'Preview'}</h2><p class="note">${isF?'White paper, Figure 1. ':''}Scroll sideways on small screens.</p><div class="scroll"><img src="${src}" alt="${isF?'The full 19-step assurance flowchart from the white paper':'Preview image'}" style="width:100%;min-width:${isF?900:0}px;height:auto;display:block"></div><div class="acts"><a class="btn" href="${WP}" target="_blank" rel="noopener">Read the white paper (PDF)</a></div>`;pn.classList.add('open');pn.setAttribute('aria-hidden','false')};
const closeFig=()=>{$('#panel').querySelector('aside').scrollTop=0;const pn=$('#panel');pn.classList.remove('open');pn.setAttribute('aria-hidden','true')};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeFig()});
document.addEventListener('click',e=>{
 const fg=e.target.closest('[data-fig]');if(fg){openFig(fg.dataset.fig);return}
 if(e.target.closest('[data-close]')){closeFig();return}
 const dk=e.target.closest('[data-dlm]');if(dk){dcty=dk.dataset.dlm;renderData();return}
 const k=e.target.closest('[data-cty]');if(k){cty=k.dataset.cty;renderData();return}
 const c=e.target.closest('#stds .chip');if(c){std=c.dataset.s||null;cty=STDCTY[std]||'All';paint();detail();renderData();if(view!=='all')draw();return}
 const g=e.target.closest('[data-go]');if(g){if(g.tagName==='A')e.preventDefault();drill(g.dataset.go,!g.closest('#flow'));return}
});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset&&e.target.dataset.go&&e.target.tagName.toLowerCase()==='g'){e.preventDefault();drill(e.target.dataset.go)}});
let rw=innerWidth;addEventListener('resize',()=>{if((rw<700)!==(innerWidth<700)){rw=innerWidth;draw()}});

function chart(b){
 const node=n=>{const [t,sub]=n.split('|');const k=t.startsWith('*');return `<div class="fn${k?' k':''}">${E(k?t.slice(1):t)}${sub?`<small>${E(sub)}</small>`:''}</div>`};
 return `<div class="fc">${b.fc.map((r,i)=>(i?'<div class="fa" aria-hidden="true">↓</div>':'')+`<div class="fr">${[].concat(r).map(node).join('')}</div>`).join('')}${b.loop?`<div class="fl">↺ ${E(b.loop)}</div>`:''}</div>`}
function renderData(){const el=document.getElementById('dataview');if(!el)return;const t=el.dataset.tab||'dlm';
 document.querySelectorAll('#datatabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.dt===t));
 el.innerHTML=t==='dlm'?dlmHtml():t==='bench'?cmbHtml()+ctyHtml():t==='reg'?regHtml():vocHtml()}
document.addEventListener('click',e=>{const b=e.target.closest('#datatabs button');if(!b)return;document.getElementById('dataview').dataset.tab=b.dataset.dt;renderData()});
crumbs();paint();renderData();if(view!=='all')draw();
}
