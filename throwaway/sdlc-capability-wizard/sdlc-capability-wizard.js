const panels = [...document.querySelectorAll('[data-step]')];
const labels = [...document.querySelectorAll('[data-step-label]')];
const selected = () => [...document.querySelectorAll('input[type="checkbox"]:checked')].map(input => input.value);
let currentStep = 1;

const providers = {
  documentation: ['local-markdown', 'github-wiki', 'confluence'],
  'source-control': ['git'],
  ci: ['powershell', 'github-actions'],
  observability: ['local-files', 'opentelemetry']
};

function renderPolicies() {
  const container = document.querySelector('#policyFields');
  container.replaceChildren();

  selected().forEach(capability => {
    const title = capability.replaceAll('-', ' ');
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <h3>${title.charAt(0).toUpperCase() + title.slice(1)}</h3>
      <label>Direction
        <select data-field="direction" data-capability="${capability}">
          <option value="read">Read only</option>
          <option value="write">Write only</option>
          <option value="read-write" selected>Read and write</option>
        </select>
      </label>
      <label>Authority
        <select data-field="authority" data-capability="${capability}">
          <option value="external" selected>External system is authoritative</option>
          <option value="harness">Harness is authoritative</option>
          <option value="shared">Shared or not decided</option>
        </select>
      </label>
      <label>Provider placeholder
        <select data-field="provider" data-capability="${capability}">
          ${(providers[capability] || ['to-be-selected']).map(provider => `<option>${provider}</option>`).join('')}
        </select>
      </label>
      <label><input type="checkbox" data-field="approvalRequired" data-capability="${capability}" checked> Require approval for writes</label>`;
    container.appendChild(wrapper);
  });
}

function configuration() {
  return {
    capabilities: Object.fromEntries(selected().map(capability => [capability, {
      direction: document.querySelector(`[data-field="direction"][data-capability="${capability}"]`)?.value,
      authority: document.querySelector(`[data-field="authority"][data-capability="${capability}"]`)?.value,
      provider: document.querySelector(`[data-field="provider"][data-capability="${capability}"]`)?.value,
      approvalRequired: document.querySelector(`[data-field="approvalRequired"][data-capability="${capability}"]`)?.checked
    }]))
  };
}

function render() {
  panels.forEach(panel => { panel.hidden = Number(panel.dataset.step) !== currentStep; });
  labels.forEach(label => label.classList.toggle('active', Number(label.dataset.stepLabel) === currentStep));
  document.querySelector('#back').disabled = currentStep === 1;
  document.querySelector('#next').hidden = currentStep === 3;
  document.querySelector('#finish').hidden = currentStep !== 3;
  if (currentStep === 2) renderPolicies();
  if (currentStep === 3) document.querySelector('#review').textContent = JSON.stringify(configuration(), null, 2);
}

document.querySelector('#next').addEventListener('click', () => { if (currentStep < 3) currentStep += 1; render(); });
document.querySelector('#back').addEventListener('click', () => { if (currentStep > 1) currentStep -= 1; render(); });
document.querySelector('#finish').addEventListener('click', () => {
  alert('Throwaway only: draft configuration captured in the review step.');
});
render();
