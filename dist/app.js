const q = (title, intro, options, caseText = '', explanation = '') =>
  ({title, intro, options, caseText, explanation});
const trials=[
 {name:'Population ethics', illustration: i => i < 2 ? worlds([50, i ? 30 : 20]) : '', steps:[
 ()=>q('Which world is better?', 'Imagine two possible worlds. Everyone in each world has the same lifetime welfare, measured on a common scale. Zero is a life neither good nor bad.', ['World A is better','World B is better','They are equally good','I need more information']),
 ()=>q('What if World B improved?', 'Keep World A exactly as it was. Now raise everyone in World B from 20 to 30. The larger world has more welfare in total, while each person in the smaller world fares better.', ['World A is better','World B is better','They are equally good','I need more information']),
 a=>a[1]===0?q('Would a higher average justify a death?', 'Try one specific rule: maximize average welfare tomorrow among the people alive tomorrow. Someone with a good future is below that average. If they died today, the average would rise even if nobody else benefited.', ['Yes, the higher average settles it','No, their claim to keep living takes priority','I am unsure'], 'The person wants to live. Would it be permissible to end their life solely to raise tomorrow’s average?'):
 a[1]===1?q('Can enough barely good lives win?', 'Suppose you can choose which population will exist. Nobody moves between worlds.', ['Yes, choose the greater total','No, the quality of those lives matters independently','I am unsure'], 'One world has flourishing lives. Another has so many people whose lives are barely worth living that its total welfare is greater. Is the second world better?'):
 q('What would settle the comparison?', 'Both worlds could distribute welfare equally and still differ in population size.', ['How each existing person would fare','Whether anyone has a claim against the choice','I doubt there is a single ranking'], 'Which consideration best explains your hesitation about ranking these worlds?')
 ],result:a=>[a[1]===0?'You favored the higher average.':a[1]===1?'You favored the larger total.':'You left the ranking open.',a[1]===0?['You also accepted the stipulated cost of maximizing the average. That pair of answers fits a rule focused on the average among survivors. Averaging lifetime welfare across everyone who ever lives counts the person who died, too.','Your answers distinguish a better population from a permissible act. A right to continue living can constrain how you pursue welfare.','Your ranking favors the higher average, while its authority over actions remains open.'][a[2]]:a[1]===1?['Both judgments fit total utilitarianism, including the implication often called the repugnant conclusion.','You favored total welfare in a close case and resisted it at the extreme. What minimum quality of life would change your judgment?','Your second choice fits a total-welfare ranking. Its implication for barely good lives remains unresolved.'][a[2]]:['Your answer points toward a person-affecting consideration. Whose interests count when the choice changes who exists?','You want to know what can be justified to the people affected. Welfare totals alone leave that unanswered.','You allow that some populations may be incomparable. That differs from judging them exactly equal.'][a[2]]]},
 {name:'Moral truth',steps:[
 ()=>q('Could everyone be morally mistaken?', 'Suppose every member of a society sincerely approves of persecuting a minority.', ['Yes, persecution could still be wrong independently of anyone’s attitudes','I condemn it, but doubt there are attitude-independent moral facts','I am unsure'], 'Could the whole society be wrong, even by a standard independent of what anyone believes?'),
 a=>q('What makes condemnation possible?',a[0]===0?'You allowed that a whole society could be mistaken. What sort of reason supports your judgment?':'Consider the claim “Hitler did nothing wrong.” How would you respond?', ['The atrocities violated a moral truth independent of anyone’s approval','I condemn the atrocities through commitments I can defend','I reject moral truth claims but still oppose cruelty','I am unsure'], 'Which answer comes closest to the grounds of your opposition to Nazi atrocities?'),
 a=>q(a[1]===0?'How would you recognize a moral error?':'What if the other person agreed on every fact?',a[1]===0?'Two thoughtful people know the same history and disagree about a moral principle.':'Someone understands the suffering involved and still endorses persecution.',a[1]===0?['One could be wrong even if we cannot tell which','Without a way to settle it, I would suspend judgment','I want to reconsider the premise']:['They are mistaken by a standard independent of either of us','I can give reasons grounded in shared human interests','Even without shared commitments, I would still oppose them'])],
 result:a=>[a[1]===0?'You grounded condemnation in moral truth.':a[1]===3?'Your grounds for condemnation remain open.':'You separated condemnation from objective moral facts.',a[1]===0?['This fits moral realism combined with fallibility. A truth can exist even when we lack a decisive test for it.','You distinguished whether a moral truth exists from whether you can know it in a particular dispute.','Your open question is what could justify belief in an attitude-independent moral truth.'][a[2]]:['Your last answer appeals to an independent standard. Consider whether that standard is itself a moral fact.','Your answer grounds criticism in human interests. The difficult case is a dispute over which interests should count.','Opposing cruelty is compatible with doubting objective moral facts. Denying objective wrongness supplies no objective verdict of innocence either.'][a[2]]]},
 {name:'Rights and consequences',steps:[
 ()=>q('May you break a promise to help?', 'You promised to help a friend move. A stranger urgently needs a ride to a clinic. Only you can drive them.', ['Break the promise','Keep the promise','It depends on what is at stake']),
 ()=>q('How much turns on consent?', 'An organizer can secretly read a private diary and use what they learn to bring several people considerable relief. The writer explicitly refused permission.', ['Read it if the overall outcome really is best','Respect the refusal despite the lost benefit','I am unsure'], 'Suppose the intrusion will never be discovered. Does the writer still have a claim against it?'),
 a=>a[1]===0?q('Would one small benefit suffice?', 'Keep the privacy violation the same. Count every effect, including the violation itself.', ['Yes, any net benefit is enough','No, the gain would have to be substantial','I am unsure'], 'What if reading the diary produced only a tiny net gain overall?'):q('Does the claim have a limit?', 'Change the stakes. Reading the diary is now the only way to prevent a catastrophe.', ['The refusal still binds','At this threshold, reading is permissible','I am unsure']),
 privacyReason,
 a => a[3] === DUTY ? compareBreaches() : compareOutcomes()
 ], result: rightsResult},
 {
   name: 'Anthropic reasoning',
   illustration: i => i === 0 ? worlds() : '',
   steps: [
     () => q('How likely is World B?',
       'A fair coin decides which world exists. You wake up alone in a room. In either world, everyone wakes in an identical room with the same memories as you.',
       ['One half. I’d keep the coin’s original odds', 'Two thirds. World B has twice as many people who could be me', 'I’m unsure'],
       '',
       'Under SIA, World B accounts for 100 of the 150 possible observers, giving it a probability of ⅔. Under SSA, everyone in both worlds shares your evidence, so the probability stays at ½.'),
     a => q('Sleeping Beauty',
       ['You kept the odds even for two different populations.', 'You gave the larger population twice the weight.', 'You left the odds of World B open.'][a[0]] +
       ' Now a fair coin decides how often you wake. On heads you wake only on Monday. On tails you wake on Monday and Tuesday, with all memory of Monday erased before Tuesday.',
       ['One half. I knew I’d wake up either way', 'One third. Only one of the three possible awakenings follows heads', 'I’m unsure'],
       'You wake up during the experiment and can’t tell which day it is. How likely is heads?',
       'If each awakening counts as a separate observation, SIA gives heads ⅓ and SSA gives it ½. Do two awakenings of one person count the same way as two people?'),
     () => q('The Doomsday Argument',
       'A fair coin decides a colony’s fate. On heads, only 100 people will ever be born there. On tails, 1,000 will. Count everyone across all generations.',
       ['Even odds. Each history has 50 people who could be me', '10 to 1 for heads. The first 50 make up a larger share of the smaller colony', 'I’m unsure'],
       'All you know about your place in the colony is that you’re among the first 50 births. What odds would you give heads?',
       'SIA counts 50 matching births in each history, so the odds stay even. SSA compares 50 out of 100 with 50 out of 1,000, giving the smaller colony a 10 to 1 advantage.'),
     () => q('The Presumptuous Philosopher',
       'Before considering your own existence, you give two theories equal odds. One predicts a million times as many observers as the other. In both universes, the same fraction of observers share your evidence.',
       ['Keep the theories equally likely', 'Favor the larger universe by a million to one', 'I’m unsure'],
       'An experiment tomorrow will settle the question. What odds should you give the larger universe today?',
       'SIA counts a million times as many observers with your evidence in the larger universe. SSA sees the same fraction in each, so the theories stay tied.')
   ],
   result: anthropicResult,
   guide: `<div class="assumptions">
     <section><h3>Self-Indication Assumption (SIA)</h3>
       <p>Weight each world’s starting probability by the <strong>number of observers</strong> who share your evidence in that world.</p></section>
     <section><h3>Self-Sampling Assumption (SSA)</h3>
       <p>Imagine you’re a random member of the group in each world. Weight its starting probability by the <strong>fraction of the group</strong> who share your evidence.</p></section>
   </div>`
 }
];

// Each case offers the original odds, revised odds, then uncertainty.
function anthropicResult([world, beauty, colony, universe]) {
  const EVEN = 0, REVISED = 1, UNSURE = 2;
  if (world !== UNSURE && universe !== UNSURE && world !== universe) {
    return ['Does scale change the rule?', world === REVISED
      ? 'Twice as many people persuaded you to favor World B, but a million times as many left the theories tied. At what point does the number stop mattering?'
      : 'You kept the coin’s odds even, then favored the larger universe. Would a million people in World B have changed your first answer?'];
  }

  const size = world === UNSURE ? universe : world;
  if (size === UNSURE || colony === UNSURE) {
    return ['When is population size a clue?',
      'In World B, everyone shares your evidence. In the colony, only the first 50 people do. Would you count how many people share your evidence or compare their share of the population?'];
  }
  if (size === colony) {
    return size === EVEN
      ? ['Population size left your odds unchanged.', 'You kept the odds even both when the number of people matching your evidence changed and when their share changed. What could your place in a population tell you about its size?']
      : ['You changed the odds both ways.', 'You favored a larger population when more people shared your evidence and a smaller colony when a greater fraction did. Which would you favor if the count and the fraction pointed in opposite directions?'];
  }

  const view = size === REVISED ? 'self-indication' : 'self-sampling';
  const analogy = beauty === UNSURE
    ? 'You left open whether to apply the same rule to separate awakenings of one person.'
    : beauty === size
      ? 'Your Sleeping Beauty answer follows the same pattern if each awakening counts separately.'
      : 'Your Sleeping Beauty answer breaks that pattern. What changes when the extra observer is you waking up a second time?';
  return [`Your population answers fit ${view}.`, analogy];
}

// The first three answers retain their original meanings in saved notebooks.
const DUTY = 0, OUTCOME = 1;
function privacyReason(a) {
  const context = a[1] === 0 ? [
    'You would read the diary even for a tiny net gain.',
    'You would need a substantial gain to read the diary.',
    'You left open whether a small gain would justify reading the diary.'
  ] : [
    'You would respect the refusal even in a catastrophe.',
    'You would read the diary to prevent a catastrophe.',
    'You left open whether a catastrophe would justify reading the diary.'
  ];
  return q('What role does consent play?',
    context[a[2]] + ' Now focus on a small benefit. Even after counting the loss of privacy, reading the diary would make the overall outcome slightly better.',
    [
      'Yes. I can still have a duty to respect the writer’s refusal',
      'No. The best overall outcome decides what I should do',
      'I’m unsure whether the refusal creates a separate duty'
    ],
    'Could the writer’s refusal still give you a duty to leave the diary closed?');
}

function compareBreaches() {
  return q('How much would it take?',
    'You can prevent harm only by reading a diary against the writer’s wishes. In one case you need a single routine entry. In the other you must read years of intimate entries. Nobody will find out in either case.',
    [
      'One cutoff applies to every duty. Both breaches require the same stakes',
      'The more serious the breach, the more harm I must prevent to justify it',
      'No amount of harm would justify either breach',
      'I could justify reading one entry, but never the entire diary',
      'I’m unsure how the two compare'
    ],
    'Would you have to prevent more harm to justify the deeper intrusion?');
}

function compareOutcomes() {
  return q('Are the two rescues equally good?',
    'Two rescue plans save the same people. Everyone’s well-being, including the writer’s, is exactly the same under both plans, now and later. Only one plan requires someone to read the diary without permission.',
    [
      'Leaving it closed is better. Privacy and well-being both matter in themselves',
      'The outcomes are equal. Only well-being matters in itself',
      'These outcomes are equal, but I count other goods like fairness alongside well-being',
      'I’m unsure what makes one outcome better'
    ],
    'Does preserving privacy make the outcome better in its own right?');
}

function rightsResult(a) {
  const [, diary, stakes, reason, comparison] = a;
  const acceptsTinyGain = diary === 0 && stakes === 0;
  const requiresMore = diary === 0 && stakes === 1;
  const acceptsException = diary === 0 || stakes === 1;

  if (reason === DUTY) {
    const [heading, explanation] = [
      ['Fixed-threshold deontology',
        'On this view, the duty to respect the refusal holds even when reading would do a little more good. Once the danger reaches a single cutoff, the outcome can decide. That cutoff stays the same for one entry and the whole diary.'],
      ['Sliding-scale threshold deontology',
        'On this view, a more serious breach requires greater danger to override the duty of privacy. The risk that justifies reading one entry could still be too small to justify reading the whole diary.'],
      ['An absolute duty of privacy',
        'For you, the writer’s refusal holds even if reading a single entry would prevent a catastrophe. You set no point at which the stakes alone would release you from that duty.'],
      ['Different limits for different breaches',
        'You allow an exception for one entry but draw an absolute line at the whole diary. A sliding threshold would still allow the deeper intrusion at sufficiently high stakes.'],
      ['A duty with an open question',
        'You give the refusal force even after weighing the outcomes. A fixed threshold would set one cutoff for all duties. A sliding threshold would rise with the gravity of the breach. You left that choice open.']
    ][comparison];

    if (comparison === 2 && acceptsException) {
      return ['When does the refusal bind?',
        'You allowed reading the diary earlier, then ruled out both intrusions at any stakes. Would the earlier case be an exception, or should the refusal always bind?'];
    }
    if (acceptsTinyGain) {
      return ['Is a small gain enough?', 'You first allowed reading for any net gain, then said the refusal could still bind you. ' +
        'Your later answers suggest ' + heading.toLowerCase() + '. Would you reconsider the tiny gain?'];
    }
    if (comparison === 4 && acceptsException) {
      return ['Threshold deontology', 'You allow an exception to a duty when enough is at stake. ' + explanation];
    }
    return [heading, explanation];
  }

  if (reason !== OUTCOME) {
    const values = [
      'You value privacy alongside well-being.',
      'You judge outcomes by well-being alone.',
      'You see room for values beyond well-being, even though the rescues ended equally well.',
      'You left open which values make an outcome better.'
    ];
    return ['Does a separate duty remain?', values[comparison] +
      ' You’re still deciding whether the best outcome settles what to do or the writer’s refusal can independently limit your choice.'];
  }

  const [heading, explanation] = [
    ['Pluralistic consequentialism',
      'You count both privacy and well-being as goods in their own right. Preserving privacy makes one rescue better even though everyone fares equally well. For you, that comparison settles what to do.'],
    ['Welfare consequentialism',
      'You choose by the overall outcome and judge it by well-being alone. Privacy matters when it affects how people fare, so the two rescues tie.'],
    ['Pluralistic consequentialism',
      'You give the two rescues equal marks, yet you judge outcomes by more than well-being. A difference in fairness, for example, could tip the balance even if nobody’s well-being changed.'],
    ['Consequentialism',
      'For you, the best outcome decides what to do. You left open whether well-being alone determines that ranking or whether other goods count in their own right.']
  ][comparison];
  if (requiresMore) {
    return ['How much better is enough?', 'Your last two answers suggest ' + heading.toLowerCase() +
      '. Earlier you wanted a substantial net gain. ' +
      'If every cost is already counted, would you still require a larger gain?'];
  }
  return [heading, explanation];
}
const main=document.querySelector('main'), dialog=document.querySelector('dialog');
let saved;try{saved=JSON.parse(localStorage.getItem('thoughtTrials1'))}catch{}
let answers=trials.map((t,i)=>{const a=[];for(const n of Array.isArray(saved?.[i])?saved[i]:[]){if(!Number.isInteger(n)||!t.steps[a.length]||!t.steps[a.length](a).options[n])break;a.push(n)}return a});
let current=0,step=answers[0].length;
function openTrial(i,s=answers[i].length){current=i;step=s;dialog.close();render();main.focus();window.scrollTo(0,0)}
function worlds(welfare) {
  const cards = [50, 100].map((n, i) => {
    const label = welfare ? `<strong>${welfare[i]}</strong> welfare per person`
      : `Created on <strong>${i ? 'tails' : 'heads'}</strong>`;
    return `<section class="world ${i ? 'b' : ''}">
      <div class="mini">World ${i ? 'B' : 'A'}</div><h3>${n} people</h3>
      <div class="plot" aria-hidden="true">${'<i></i>'.repeat(n)}</div>
      <footer>${label}</footer>
    </section>`;
  });
  return `<div class="worlds">${cards.join('')}</div>`;
}
function isComplete(trial, responses) {
  return responses.length === trial.steps.length;
}

function render(){
const t = trials[current], a = answers[current], done = step === t.steps.length;
const side='<aside><h2>The trials</h2><nav>'+trials.map((x,i)=>'<button class="'+(current===i?'active':'')+'" data-trial="'+i+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+x.name+'</button>').join('')+'</nav><p>Your notebook keeps your answers and the arguments they support on this device.</p></aside>';
const progress = done ? 'Reflection' : `Question ${step + 1} of ${t.steps.length}`;
let body = `<div class="eyebrow">${t.name} &nbsp; / &nbsp; <span>${progress}</span></div>`;
if (done) {
  const [heading, note] = t.result(a);
  const next = trials[current + 1];
  body += `<h1>${heading}</h1><p class="lead">${note}</p>${t.guide || ''}<h2>Your reasoning</h2>`;
  body += a.map((n, j) => {
    const question = t.steps[j](a);
    return `<button class="entry" data-edit="${j}"><small>${question.title}</small>${question.options[n]}
      ${question.explanation ? `<span class="explanation">${question.explanation}</span>` : ''}
    </button>`;
  }).join('');
  body += `<button class="action" id="next">${next ? 'Explore ' + next.name.toLowerCase() : 'Open my notebook'}</button>`;
} else {
  const x = t.steps[step](a);
  body += `<h1>${x.title}</h1><p class="lead">${x.intro}</p>`;
  body += t.illustration?.(step) || '';
  if (x.caseText) body += `<div class="case">${x.caseText}</div>`;
  body += '<div class="choices">' + x.options.map((s, i) =>
    `<button class="choice" data-answer="${i}">${s}</button>`).join('') + '</div>';
  if (step) body += '<button class="back" id="back">Previous question</button>';
}
main.innerHTML = `<div class="layout"><article>${body}</article>${side}</div>`;
document.querySelector('#count').textContent = trials.filter((trial, i) => isComplete(trial, answers[i])).length;
}

function notebook() {
  document.querySelector('#entries').innerHTML = trials.map((trial, i) => {
    const a = answers[i];
    const summary = isComplete(trial, a) ? trial.result(a)[0]
      : a.length ? `Continue at question ${a.length + 1} of ${trial.steps.length}` : 'Start trial';
    return `<button class="entry" data-trial="${i}"><small>${trial.name}</small>${summary}</button>`;
  }).join('');
  dialog.showModal();
}

document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.answer!==undefined){const n=Number(b.dataset.answer),a=answers[current];if(a[step]!==n)a.splice(step,Infinity,n);try{localStorage.setItem('thoughtTrials1',JSON.stringify(answers))}catch{}openTrial(current,step+1)}
else if(b.dataset.trial!==undefined)openTrial(Number(b.dataset.trial));
else if(b.dataset.edit!==undefined)openTrial(current,Number(b.dataset.edit));
else if(b.id==='back')openTrial(current,step-1);
else if(b.id==='notes')notebook();
else if(b.id==='next')trials[current+1] ? openTrial(current+1) : notebook();
else if(b.id==='close')dialog.close()});render();
