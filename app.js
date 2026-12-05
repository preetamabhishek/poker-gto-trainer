const RANKS = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2'];
const SUITS = [
    { symbol: '♠', color: 'black' },
    { symbol: '♥', color: 'red' },
    { symbol: '♦', color: 'red' },
    { symbol: '♣', color: 'black' }
];

let currentScenario = null;
let currentHandCode = "";
let score = 0;
let total = 0;

// Generate a random 2-card hand and its notation (e.g., "AKs", "77", "T9o")
function generateRandomHand() {
    const r1 = Math.floor(Math.random() * RANKS.length);
    const r2 = Math.floor(Math.random() * RANKS.length);
    let s1 = Math.floor(Math.random() * SUITS.length);
    let s2 = Math.floor(Math.random() * SUITS.length);

    // Prevent exact duplicate card (e.g., two Ace of Spades)
    while (r1 === r2 && s1 === s2) {
        s2 = Math.floor(Math.random() * SUITS.length);
    }

    // Order higher rank first
    const highIdx = Math.min(r1, r2);
    const lowIdx = Math.max(r1, r2);
    const highRank = RANKS[highIdx];
    const lowRank = RANKS[lowIdx];

    let handCode = "";
    if (highIdx === lowIdx) {
        handCode = highRank + lowRank; // Pair (e.g., "88")
    } else if (s1 === s2) {
        handCode = highRank + lowRank + "s"; // Suited (e.g., "A7s")
    } else {
        handCode = highRank + lowRank + "o"; // Offsuit (e.g., "A7o")
    }

    const card1HTML = `<span class="${SUITS[s1].color === 'red' ? 'red-suit' : ''}">${RANKS[r1]}${SUITS[s1].symbol}</span>`;
    const card2HTML = `<span class="${SUITS[s2].color === 'red' ? 'red-suit' : ''}">${RANKS[r2]}${SUITS[s2].symbol}</span>`;

    return { code: handCode, html: `${card1HTML} ${card2HTML}` };
}

// Helper to expand shorthand ranges like "77+" or "ATo+"
function isHandInRange(handCode, rangeList) {
    if (!rangeList || rangeList.length === 0) return false;
    if (rangeList.includes(handCode)) return true;

    const hRank1 = RANKS.indexOf(handCode[0]);
    const hRank2 = RANKS.indexOf(handCode[1]);
    const hType = handCode.length === 3 ? handCode[2] : 'p'; // 'p' = pair, 's' = suited, 'o' = offsuit

    for (let item of rangeList) {
        if (item.endsWith('+')) {
            const base = item.slice(0, -1);
            const bRank1 = RANKS.indexOf(base[0]);
            const bRank2 = RANKS.indexOf(base[1]);
            const bType = base.length === 3 ? base[2] : 'p';

            if (hType === 'p' && bType === 'p' && hRank1 <= bRank1) {
                return true; // e.g., hand is 99 (idx 5), range is 77+ (idx 7) -> 5 <= 7 is true
            }
            if (hType !== 'p' && hType === bType && hRank1 === bRank1 && hRank2 <= bRank2) {
                return true; // e.g., hand is AJs, range is ATs+
            }
        }
    }
    return false;
}

// Determine the optimal GTO action for the current hand & scenario
function getOptimalAction(handCode, scenario) {
    if (isHandInRange(handCode, scenario.shoveRange)) return "SHOVE";
    if (isHandInRange(handCode, scenario.raiseRange)) return "RAISE";
    if (isHandInRange(handCode, scenario.callRange)) return "CALL";
    return "FOLD";
}

function nextHand() {
    document.getElementById('feedback-box').classList.add('hidden');
    document.getElementById('action-buttons').classList.remove('hidden');

    const stackFilter = document.getElementById('stack-select').value;
    const modeFilter = document.getElementById('mode-select').value;

    // Filter scenarios based on user dropdowns
    const filtered = GTO_SCENARIOS.filter(s => {
        const stackMatch = (stackFilter === 'all') || (s.stack.toString() === stackFilter);
        const modeMatch = (modeFilter === 'all') || (s.mode === modeFilter);
        return stackMatch && modeMatch;
    });

    const pool = filtered.length > 0 ? filtered : GTO_SCENARIOS;
    currentScenario = pool[Math.floor(Math.random() * pool.length)];

    // Bias hand generation 60% of the time toward playable/borderline hands so you don't just fold 72o all day
    let hand = generateRandomHand();
    let attempts = 0;
    while (getOptimalAction(hand.code, currentScenario) === "FOLD" && Math.random() < 0.6 && attempts < 10) {
        hand = generateRandomHand();
        attempts++;
    }
    currentHandCode = hand.code;

    // Update UI
    document.getElementById('hero-pos').innerText = currentScenario.position;
    document.getElementById('hero-stack').innerText = `${currentScenario.stack} BB`;
    const formattedPrompt = currentScenario.prompt.replace(/\b(UTG|LJ|Lojack|HJ|Hijack|CO|Cutoff|BTN|Button|SB|Small Blind|BB|Big Blind)\b/g, '<strong>$1</strong>');
    document.getElementById('action-prompt').innerHTML = formattedPrompt;
    document.getElementById('hero-hand').innerHTML = hand.html;

    // Show/hide buttons relevant to the scenario
    document.getElementById('btn-call').style.display = currentScenario.availableActions.includes('CALL') ? 'block' : 'none';
    document.getElementById('btn-raise').style.display = currentScenario.availableActions.includes('RAISE') ? 'block' : 'none';
}

function submitAnswer(userChoice) {
    const optimal = getOptimalAction(currentHandCode, currentScenario);
    const isCorrect = (userChoice === optimal);

    total++;
    if (isCorrect) score++;
    document.getElementById('score').innerText = score;
    document.getElementById('total').innerText = total;

    const feedbackBox = document.getElementById('feedback-box');
    const feedbackTitle = document.getElementById('feedback-title');
    
    feedbackBox.classList.remove('hidden', 'wrong');
    document.getElementById('action-buttons').classList.add('hidden');

    if (isCorrect) {
        feedbackTitle.innerText = `✅ Optimal! (${currentHandCode} is a ${optimal})`;
        feedbackTitle.style.color = "#10b981";
    } else {
        feedbackBox.classList.add('wrong');
        feedbackTitle.innerText = `❌ Suboptimal. You chose ${userChoice}, GTO is ${optimal}`;
        feedbackTitle.style.color = "#ef4444";
    }

    document.getElementById('feedback-explanation').innerText = currentScenario.explanations[optimal];
    document.getElementById('threshold-text').innerText = currentScenario.thresholdText;
}

// Reload hand if filters change
document.getElementById('stack-select').addEventListener('change', nextHand);
document.getElementById('mode-select').addEventListener('change', nextHand);

// Start first hand
nextHand();
