(() => {
  'use strict';
  const root = document.getElementById('likelihood-controls');
  const fallback = document.getElementById('likelihood-fallback');
  if (!root || !fallback) return;
  const scenario = [60,20];
  root.innerHTML = `
    <fieldset class="reveal-controls likelihood-controls">
      <legend>Set hypothetical likelihoods for the same observation</legend>
      <div class="likelihood-presets" aria-label="Illustrative examples">
        <button type="button" data-likelihood="60,20">Human-favoring example</button>
        <button type="button" data-likelihood="60,60">Equal likelihoods</button>
        <button type="button" data-likelihood="20,80">Revelation-favoring example</button>
      </div>
      <div class="likelihood-row">
        <label for="likelihood-n"><strong>Human-process model</strong><span> P(D* | Hₙ, B)</span></label>
        <output id="likelihood-n-output" for="likelihood-n">0.60</output>
        <input type="range" id="likelihood-n" min="1" max="100" step="1" value="60" aria-label="Hypothetical conditional likelihood, human-process model">
        <div class="likelihood-track" aria-hidden="true"><span id="likelihood-n-bar"></span></div>
      </div>
      <div class="likelihood-row">
        <label for="likelihood-r"><strong>Specified revelation model</strong><span> P(D* | R꜀, B)</span></label>
        <output id="likelihood-r-output" for="likelihood-r">0.20</output>
        <input type="range" id="likelihood-r" min="1" max="100" step="1" value="20" aria-label="Hypothetical conditional likelihood, specified revelation model">
        <div class="likelihood-track alt" aria-hidden="true"><span id="likelihood-r-bar"></span></div>
      </div>
      <div class="likelihood-scale" aria-hidden="true"><span>0</span><span>0.5</span><span>1</span></div>
      <p class="likelihood-note">Inputs are limited to positive probabilities so the likelihood ratio remains defined. Compare the bar lengths for the same observation, not probabilities of the models.</p>
    </fieldset>
    <div class="likelihood-result" aria-live="polite" aria-atomic="true">
      <span class="result-label">Bayes factor, human vs. revelation</span>
      <strong id="likelihood-ratio">3</strong>
      <p id="likelihood-verdict">The observation is 3 times as likely under the human-process model.</p>
    </div>
    <p class="likelihood-note">A Bayes factor multiplies existing odds. It is not a posterior probability. Equal likelihoods for this observation give no update; observational equivalence requires equal predictive distributions over every observable outcome.</p>
  `;
  const get = id => document.getElementById(id);
  const n = get('likelihood-n'), r = get('likelihood-r');
  const pretty = x => x.toFixed(2).replace(/\.?0+$/, '');
  function update() {
    const a = Number(n.value), b = Number(r.value);
    if (!Number.isFinite(a) || !Number.isFinite(b) || a <= 0 || b <= 0) return;
    get('likelihood-n-output').textContent = (a/100).toFixed(2);
    get('likelihood-r-output').textContent = (b/100).toFixed(2);
    get('likelihood-n-bar').style.width = a+'%';
    get('likelihood-r-bar').style.width = b+'%';
    n.setAttribute('aria-valuetext',(a/100).toFixed(2));
    r.setAttribute('aria-valuetext',(b/100).toFixed(2));
    const ratio = a/b;
    // Avoid rounding a nonzero ratio to zero or a near-tie to an exact tie.
    const result = ratio >= 0.1 ? ratio.toPrecision(3) : ratio.toPrecision(2);
    get('likelihood-ratio').textContent = Number(result).toString();
    get('likelihood-verdict').textContent = a === b ?
      'Both models assign the observation the same likelihood. The odds do not change.' :
      a > b ? 'The observation is '+pretty(ratio)+' times as likely under the human-process model.' :
        'The observation is '+pretty(1/ratio)+' times as likely under the specified revelation model.';
  }
  root.querySelectorAll('[data-likelihood]').forEach(button => button.addEventListener('click', () => {
    const [a,b] = button.dataset.likelihood.split(',');
    n.value=a; r.value=b; update();
  }));
  n.addEventListener('input',update);
  r.addEventListener('input',update);
  n.value=String(scenario[0]);r.value=String(scenario[1]);
  update();
  root.hidden=false;fallback.hidden=true;
})();
