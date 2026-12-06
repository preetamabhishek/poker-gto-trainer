const RANKS = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2'];
const SUITS = [
    { symbol: '♠', color: 'black' },
    { symbol: '♥', color: 'red' },
    { symbol: '♦', color: 'red' },
    { symbol: '♣', color: 'black' }
];

let currentScenario = null;
let currentHandCode = "";

// Load saved stats from localStorage or create fresh stats object
const STORAGE_KEY = "gto_poker_trainer_stats_v1";
let userStats = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
    score: 0,
    total: 0,
    byStack: {},
    byPos: {},
    byMode: {}
};

function saveStats() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userStats));
}

function recordCategoryStat(bucket, key, isCorrect) {
    if (!bucket[key]) bucket[key] = { correct: 0, total: 0 };
    bucket[key].total++;
    if (isCorrect) bucket[key].correct++;
}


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

const TABLE_SEATS = ["UTG", "UTG1", "LJ", "HJ", "CO", "BTN", "SB", "BB"];

function detectVillain(prompt, heroPos) {
    if (prompt.startsWith("Folded to you") || prompt.startsWith("First to act")) return null;
    const posMap = {
        "UTG": "UTG", "UTG+1": "UTG1", "LJ": "LJ", "Lojack": "LJ",
        "HJ": "HJ", "Hijack": "HJ", "CO": "CO", "Cutoff": "CO",
        "BTN": "BTN", "Button": "BTN", "SB": "SB", "Small Blind": "SB", "BB": "BB"
    };
    for (let key of Object.keys(posMap)) {
        const seatCode = posMap[key];
        if (seatCode !== heroPos && new RegExp(`\\b${key}\\b`).test(prompt)) {
            let tag = "2BB";
            let isLimp = false;
            if (/All-In|shoves/i.test(prompt)) tag = "ALL-IN";
            else if (/limps/i.test(prompt)) { tag = "LIMP"; isLimp = true; }
            return { seat: seatCode, tag, isLimp };
        }
    }
    return null;
}

function renderPokerTable(scenario) {
    const oval = document.getElementById('poker-oval');
    if (!oval) return;

    const villain = detectVillain(scenario.prompt, scenario.position);
    let seatsHTML = `<div class="dealer-btn">D</div>`;

    TABLE_SEATS.forEach(seat => {
        const isHero = (seat === scenario.position);
        const isVillain = (villain && seat === villain.seat);
        let label = seat === "UTG1" ? "UTG+1" : seat;
        let extraClass = "";

        if (isHero) {
            label = `★ ${label}`;
            extraClass = "hero";
        } else if (isVillain) {
            label = `${label} (${villain.tag})`;
            extraClass = villain.isLimp ? "villain villain-limp" : "villain";
        }

        seatsHTML += `<div class="seat pos-${seat} ${extraClass}">${label}</div>`;
    });

    oval.innerHTML = seatsHTML;
}


function formatPokerShorthand(scenario) {
    let text = scenario.prompt;

    // 1. Condense common tournament prefixes & phrases into clean shorthand
    text = text
        .replace(/Stone Money Bubble!\s*/gi, '<span class="tag-icm">BUBBLE</span> ')
        .replace(/Final Table Bubble \(10 left, 9 make FT\)\.\s*/gi, '<span class="tag-icm">FT BUBBLE</span> ')
        .replace(/Final Table \(([^)]+)\)\.\s*/gi, '<span class="tag-icm">FT ($1)</span> ')
        .replace(/First to act (\w+) \(8-handed\) with (\d+ BB)\./gi, 'First to act: <strong>Hero $1</strong> ($2)')
        .replace(/Folded to you (?:on the |in the |in )?(\w+)(?: \([^)]+\))? with (\d+ BB)\./gi, 'F to <strong>Hero $1</strong> ($2)')
        .replace(/Folded to you (?:on the |in the |in )?(\w+) \((\d+ BB)[^)]*\)\./gi, 'F to <strong>Hero $1</strong> ($2)')
        .replace(/You are (?:on the |in the |in )?(\w+) with (\d+ BB)\./gi, '<strong>Hero $1</strong> ($2)')
        .replace(/min-raises(?: \w+)? to (\d+ BB)/gi, 'RFI $1')
        .replace(/shoves All-In|goes All-In/gi, 'SHOVES')
        .replace(/open-limps for (\d+ BB)/gi, 'LIMP $1')
        .replace(/Folded to/gi, 'F to')
        .replace(/\.\s+/g, '; ')
        .replace(/\.$/, '')
        .replace(/(\d+)\s+BB/g, '$1BB');

    // 2. Standardize full position names to crisp 2-3 letter codes & bold them
    const shortPos = {
        "Lojack": "LJ", "Hijack": "HJ", "Cutoff": "CO",
        "Button": "BTN", "Small Blind": "SB", "Big Blind": "BB"
    };
    Object.keys(shortPos).forEach(full => {
        text = text.replace(new RegExp(`\\b${full}\\b`, 'g'), shortPos[full]);
    });

    text = text.replace(/\b(UTG\+1|UTG|LJ|HJ|CO|BTN|SB|BB)\b/g, '<strong>$1</strong>');
    return text;
}

function nextHand() {
    document.getElementById('feedback-box').classList.add('hidden');
    document.getElementById('range-chart-container').innerHTML = "";
    document.getElementById('action-buttons').classList.remove('hidden');

    const stackFilter = document.getElementById('stack-select').value;
    const posFilter = document.getElementById('pos-select').value;
    const modeFilter = document.getElementById('mode-select').value;

    // Filter scenarios based on user dropdowns
    const filtered = GTO_SCENARIOS.filter(s => {
        const stackMatch = (stackFilter === 'all') || (s.stack.toString() === stackFilter);
        const posMatch = (posFilter === 'all') || (s.position === posFilter);
        const modeMatch = (modeFilter === 'all') || (s.mode === modeFilter);
        return stackMatch && posMatch && modeMatch;
    });

    const hasExactMatch = filtered.length > 0;
    const pool = hasExactMatch ? filtered : GTO_SCENARIOS;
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
    renderPokerTable(currentScenario);
    document.getElementById('hero-stack').innerText = `${currentScenario.stack} BB`;

    const fallbackPrefix = hasExactMatch ? "" : '<span class="tag-icm">No exact match — random</span> ';
    document.getElementById('action-prompt').innerHTML = fallbackPrefix + formatPokerShorthand(currentScenario);
    document.getElementById('hero-hand').innerHTML = hand.html;

    // Show/hide buttons relevant to the scenario
    document.getElementById('btn-call').style.display = currentScenario.availableActions.includes('CALL') ? 'block' : 'none';
    document.getElementById('btn-raise').style.display = currentScenario.availableActions.includes('RAISE') ? 'block' : 'none';
}

function renderRangeChart(scenario, playedHand) {
    const container = document.getElementById('range-chart-container');
    if (!container) return;

    let legendHTML = `<div class="chart-legend">`;
    if (scenario.shoveRange.length) legendHTML += `<div class="legend-item"><span class="legend-box cell-SHOVE"></span>Shove</div>`;
    if (scenario.raiseRange.length) legendHTML += `<div class="legend-item"><span class="legend-box cell-RAISE"></span>Raise</div>`;
    if (scenario.callRange.length)  legendHTML += `<div class="legend-item"><span class="legend-box cell-CALL"></span>Call</div>`;
    legendHTML += `<div class="legend-item"><span class="legend-box cell-FOLD"></span>Fold</div>`;
    legendHTML += `<div class="legend-item"><span style="color:#facc15;">■</span>Your Hand</div></div>`;

    let gridHTML = `<div class="range-grid">`;
    for (let row = 0; row < 13; row++) {
        for (let col = 0; col < 13; col++) {
            let hand = "";
            if (row === col) {
                hand = RANKS[row] + RANKS[col]; // Pair
            } else if (row < col) {
                hand = RANKS[row] + RANKS[col] + "s"; // Suited (top-right)
            } else {
                hand = RANKS[col] + RANKS[row] + "o"; // Offsuit (bottom-left)
            }

            const action = getOptimalAction(hand, scenario);
            const isCurrent = (hand === playedHand) ? "current-hand" : "";
            gridHTML += `<div class="grid-cell cell-${action} ${isCurrent}">${hand}</div>`;
        }
    }
    gridHTML += `</div>`;

    container.innerHTML = legendHTML + gridHTML;
}

function submitAnswer(userChoice) {
    const optimal = getOptimalAction(currentHandCode, currentScenario);
    const isCorrect = (userChoice === optimal);

    // Update overall and category stats
    userStats.total++;
    if (isCorrect) userStats.score++;
    recordCategoryStat(userStats.byStack, `${currentScenario.stack} BB`, isCorrect);
    recordCategoryStat(userStats.byPos, currentScenario.position, isCorrect);
    recordCategoryStat(userStats.byMode, currentScenario.mode, isCorrect);
    saveStats();
    updateStatsUI();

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
    renderRangeChart(currentScenario, currentHandCode);
}


// Reload hand if filters change
document.getElementById('stack-select').addEventListener('change', nextHand);
document.getElementById('pos-select').addEventListener('change', nextHand);
document.getElementById('mode-select').addEventListener('change', nextHand);

function toggleStats() {
    document.getElementById('stats-panel').classList.toggle('hidden');
}

function resetStats() {
    if (confirm("Reset all your saved stats and leak history?")) {
        userStats = { score: 0, total: 0, byStack: {}, byPos: {}, byMode: {} };
        saveStats();
        updateStatsUI();
    }
}

function renderStatList(elementId, bucket, leakCandidates) {
    const ul = document.getElementById(elementId);
    ul.innerHTML = "";
    const keys = Object.keys(bucket);
    if (keys.length === 0) {
        ul.innerHTML = `<li style="color:#64748b;">No hands yet</li>`;
        return;
    }

    keys.forEach(key => {
        const { correct, total } = bucket[key];
        const pct = Math.round((correct / total) * 100);
        const colorClass = pct >= 80 ? 'stat-good' : (pct >= 60 ? 'stat-mid' : 'stat-bad');
        ul.innerHTML += `<li><span>${key}</span><span class="${colorClass}">${pct}% (${correct}/${total})</span></li>`;

        if (total >= 3 && pct < 75) {
            leakCandidates.push({ label: key, pct, total });
        }
    });
}

function updateStatsUI() {
    document.getElementById('score').innerText = userStats.score;
    document.getElementById('total').innerText = userStats.total;
    const acc = userStats.total > 0 ? Math.round((userStats.score / userStats.total) * 100) : 0;
    document.getElementById('accuracy').innerText = `${acc}%`;

    const leakCandidates = [];
    renderStatList('stack-stats', userStats.byStack, leakCandidates);
    renderStatList('pos-stats', userStats.byPos, leakCandidates);
    renderStatList('mode-stats', userStats.byMode, leakCandidates);

    const leakBanner = document.getElementById('biggest-leak');
    if (leakCandidates.length > 0) {
        leakCandidates.sort((a, b) => a.pct - b.pct);
        const worst = leakCandidates[0];
        leakBanner.innerHTML = `⚠️ <strong>Biggest Leak:</strong> ${worst.label} (${worst.pct}% accuracy over ${worst.total} hands)`;
    } else if (userStats.total >= 3) {
        leakBanner.innerHTML = `🔥 <strong>Looking sharp!</strong> No major leaks detected yet (75%+ across tested spots).`;
    } else {
        leakBanner.innerText = "Play at least 3 hands in a spot to detect leaks!";
    }
}

// Initialize saved score & first hand
updateStatsUI();
nextHand();
