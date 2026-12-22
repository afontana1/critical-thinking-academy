(() => {
  'use strict';
  const controls = document.getElementById('model-controls');
  const interactive = document.getElementById('model-interactive');
  const fallback = document.getElementById('model-static');
  const graph = document.getElementById('model-graphic');
  const details = document.getElementById('model-questions');
  const mobile = document.getElementById('model-mobile');
  if (!controls || !interactive || !fallback || !graph || !details) return;
  const stages = [
    ['Historical context','Inherited language and institutions'],
    ['Human experience and cognition','Motivations and conceptual repertoire'],
    ['Textual production','Composition, editing, wording'],
    ['Transmission','Copying, variation and translation'],
    ['Canon and authority','Recognition and selection'],
    ['Interpretation and reception','Beliefs, practice and later context']
  ];
  const choices = [
    {id:'1',label:'Dictation',stage:2,claim:'God directly supplies particular words.',test:'Which wording is guaranteed, how is its source authenticated, and which evidence would distinguish dictation from human composition?'},
    {id:'2',label:'Verbal guidance',stage:2,claim:'God guides wording while human authors retain their distinctive voices.',test:'Which features of the original text are protected? Can the alleged guidance be differentiated from ordinary composition?'},
    {id:'3',label:'Conceptual disclosure',stage:1,claim:'God supplies specific conceptual or propositional content to a human author.',test:'Which ideas were disclosed, and what independent evidence distinguishes disclosure from intellectual inheritance and innovation?'},
    {id:'4',label:'Revelatory experience',stage:1,claim:'God causes or participates in an encounter subsequently reported by a human being.',test:'What authenticates the experiencer’s attribution of the source? What follows, if anything, about the accuracy of the written account?'},
    {id:'5',label:'Providential arrangement',stage:0,claim:'God organizes historical conditions toward a revelatory objective.',test:'What objective and historically observable pattern are specified independently of the outcome? Broad providence may act at other stages as well.'},
    {id:'6',label:'Preservation',stage:3,claim:'God safeguards the relevant text or its intended content through transmission.',test:'Does the claim concern every word, recoverability, or an essential message? How should textual variation be evaluated under that standard?'},
    {id:'7',label:'Canon guidance',stage:4,claim:'God guides the recognition of authoritative writings.',test:'Which collection and community are guided? What criterion independently identifies the correct canon?'},
    {id:'8',label:'Interpretive illumination',stage:5,claim:'God aids readers or institutions in recovering intended truth.',test:'For which audience, propositions and conditions is reliable reception predicted? How can correct interpretation be recognized?'}
  ];
  const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const selected = new Set();
  const sub = '₀₁₂₃₄₅₆₇₈₉';
  const label = x => 'R'+sub[Number(x.id)];
  controls.innerHTML = '<fieldset class="reveal-controls"><legend>Add hypothesized revelatory components</legend><div class="control-grid">'+choices.map(x=>'<label class="reveal-option"><input type="checkbox" value="'+x.id+'"><span><strong>'+label(x)+'</strong> · '+esc(x.label)+'</span></label>').join('')+'</div><div class="model-presets" aria-label="Illustrative configurations"><button type="button" data-model="4">Experience only</button><button type="button" data-model="2,6">Wording and preservation</button><button type="button" data-model="2,6,7,8">Text through interpretation</button></div><div class="model-actions"><button type="button" id="reset-model">Reset to human-only model</button><span id="model-summary" class="model-summary" aria-live="polite"></span></div></fieldset>';
  const inputs = Array.from(controls.querySelectorAll('input[type="checkbox"]'));
  const summary = document.getElementById('model-summary');
  function render() {
    const active = choices.filter(x=>selected.has(x.id));
    summary.textContent = active.length ? 'Additional components: '+active.map(label).join(', ') : 'Baseline: no additional divine component';
    const byStage = stages.map((_,i)=>active.filter(x=>x.stage===i));
    // Draw an explicit non-observed divine source and connect each selected stage.
    const line = '<defs><marker id="model-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor" opacity=".65"/></marker><marker id="model-gold-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#b77928"/></marker></defs>';
    const svg = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 550" font-family="system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" role="presentation">'+line];
    stages.forEach((s,i)=>{
      const y=18+i*84, has=byStage[i].length>0;
      svg.push('<rect x="27" y="'+y+'" width="505" height="66" rx="9" fill="currentColor" fill-opacity=".045" stroke="'+(has?'#b77928':'currentColor')+'" stroke-opacity="'+(has?'1':'.36')+'" stroke-width="'+(has?'2.2':'1.2')+'"/>');
      svg.push('<text x="279.5" y="'+(y+27)+'" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor">'+esc(s[0])+'</text><text x="279.5" y="'+(y+49)+'" text-anchor="middle" font-size="14" fill="currentColor" opacity=".78">'+esc(s[1])+'</text>');
      if(i<stages.length-1)svg.push('<path d="M279.5 '+(y+66)+'V'+(y+81)+'" stroke="currentColor" stroke-opacity=".55" stroke-width="1.8" fill="none" marker-end="url(#model-arrow)"/>');
      if(has){
        // All components aimed at this stage share one dashed edge, labeled jointly.
        const yy=y+33;
        svg.push('<path d="M785 '+yy+'H715" stroke="#b77928" stroke-width="2" stroke-dasharray="6 5" fill="none"/><path d="M591 '+yy+'H537" stroke="#b77928" stroke-width="2" stroke-dasharray="6 5" fill="none" marker-end="url(#model-gold-arrow)"/>');
        svg.push('<rect x="591" y="'+(yy-14)+'" width="124" height="28" rx="6" fill="#b77928" fill-opacity=".15" stroke="#b77928"/>');
        svg.push('<text x="653" y="'+(yy+5)+'" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">'+esc(byStage[i].map(label).join(' + '))+'</text>');
      }
    });
    if(active.length){
      const ys=byStage.map((x,i)=>x.length?51+i*84:null).filter(x=>x!==null);
      if(ys.length>1)svg.push('<path d="M785 '+Math.min(...ys)+'V'+Math.max(...ys)+'" stroke="#b77928" stroke-width="2" stroke-dasharray="6 5" fill="none"/>');
      ys.forEach(y=>svg.push('<circle cx="785" cy="'+y+'" r="4" fill="#b77928"/>'));
      svg.push('<text x="785" y="14" text-anchor="middle" font-size="13" font-weight="650" fill="currentColor"><tspan x="785">Proposed divine</tspan><tspan x="785" dy="16">influence</tspan></text>');
    }else{
      svg.push('<rect x="589" y="175" width="262" height="144" rx="9" fill="currentColor" fill-opacity=".025" stroke="currentColor" stroke-opacity=".32"/><text x="720" y="218" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor">Human-only baseline</text><text x="720" y="246" text-anchor="middle" font-size="14" fill="currentColor"><tspan x="720">No additional special</tspan><tspan x="720" dy="20">revelatory influence.</tspan></text>');
    }
    svg.push('<text x="27" y="534" font-size="13" fill="currentColor" opacity=".8">Solid arrows: ordinary mechanisms · Dashed arrows: proposed additional influence</text></svg>');
    graph.innerHTML=svg.join('');
    graph.setAttribute('aria-label', (active.length?'Human mechanisms plus '+active.map(x=>label(x)+' '+x.label).join(', '):'Human-only baseline')+'. Ordinary paths remain in place; each added contribution targets an indicated stage.');
    if (mobile) {
      mobile.innerHTML = stages.map((s,i)=>{
        const added = byStage[i];
        const targets = added.length ? '<span class="stage-intervention">Proposed divine influence → '+added.map(x=>esc(label(x)+' '+x.label)).join(' + ')+'</span>' : '';
        return '<div class="model-stage'+(added.length?' active':'')+'"><strong>'+esc(s[0])+'</strong><span class="stage-text">'+esc(s[1])+'</span>'+targets+'</div>'+(i<stages.length-1?'<div class="stage-arrow" aria-hidden="true">↓</div>':'');
      }).join('')+'<p class="model-legend">'+(active.length?'Highlighted stages identify hypothesized interventions, not measured effects.':'Baseline: no additional divine influence.')+'</p>';
    }
    details.innerHTML = active.length ? '<h4>What the selected components add</h4>'+active.map(x=>'<p><strong>'+label(x)+' — '+esc(x.label)+'.</strong> '+esc(x.claim)+' <strong>Test:</strong> '+esc(x.test)+'</p>').join('')+'<p>These components may interact. The diagram does not assume independence or guarantee any particular outcome. Specify the audience, scope, objective and fidelity before comparing likelihoods.</p>' : '<h4>Human-only model</h4><p>The observable lifecycle can be investigated through authorship, transmission, selection and interpretation. Choose one or more components to specify a further causal claim and its evidential burden.</p>';
  }
  inputs.forEach(x=>x.addEventListener('change',()=>{if(x.checked)selected.add(x.value);else selected.delete(x.value);render();}));
  function choose(ids){
    selected.clear();
    ids.forEach(id=>selected.add(id));
    inputs.forEach(x=>x.checked=selected.has(x.value));
    render();
  }
  Array.from(controls.querySelectorAll('[data-model]')).forEach(button=>button.addEventListener('click',()=>choose(button.dataset.model.split(','))));
  document.getElementById('reset-model').addEventListener('click',()=>choose([]));
  render(); // Only replace the static diagram after successful initialization.
  interactive.hidden=false;
  controls.hidden=false;
  fallback.hidden=true;
})();
