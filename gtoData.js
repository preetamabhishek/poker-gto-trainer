// GTO Scenarios Database (8-Max Tournament Chip EV with 1 BB Ante)
const GTO_SCENARIOS = [
    // ==========================================
    // 10 BB STACK SCENARIOS
    // ==========================================
    {
        id: "10bb_utg_rfi",
        stack: 10,
        mode: "RFI",
        position: "UTG",
        prompt: "First to act UTG (8-handed) with 10 BB.",
        availableActions: ["FOLD", "SHOVE"],
        shoveRange: ["55+", "A8s+", "ATo+", "KTs+", "KQo", "QJs"],
        callRange: [],
        raiseRange: [],
        thresholdText: "Shove ~13% of hands: 55+, A8s+, ATo+, KTs+, KQo, QJs.",
        explanations: {
            SHOVE: "With 10 BB UTG, you need a strong, linear range (55+, A8s+, ATo+, KTs+) that holds decent equity when called by one of the 7 players behind you.",
            FOLD: "With 7 players left to act behind you, weaker hands get called and dominated too often. Save your 10 BB for a better spot."
        }
    },
    {
        id: "10bb_hj_rfi",
        stack: 10,
        mode: "RFI",
        position: "HJ",
        prompt: "Folded to you in the Hijack (4 players left to act) with 10 BB.",
        availableActions: ["FOLD", "SHOVE"],
        shoveRange: ["33+", "A4s+", "A9o+", "K9s+", "KJo+", "QTs+", "JTs"],
        callRange: [],
        raiseRange: [],
        thresholdText: "Shove ~20% of hands: 33+, A4s+, A9o+, K9s+, KJo+, QTs+, JTs.",
        explanations: {
            SHOVE: "From the Hijack with only 4 players behind, you can profitably jam pairs 33+, strong suited cards, and A9o+ to pick up the 2.5 BB dead money.",
            FOLD: "Even from middle position, offsuit trash and weak suited connectors lack the fold equity and raw equity needed to shove into 4 remaining players."
        }
    },
    {
        id: "10bb_btn_rfi",
        stack: 10,
        mode: "RFI",
        position: "BTN",
        prompt: "Folded to you on the Button (10 BB effective).",
        availableActions: ["FOLD", "SHOVE"],
        shoveRange: ["22+", "A2s+", "A2o+", "K2s+", "K7o+", "Q5s+", "Q9o+", "J7s+", "J9o+", "T7s+", "T9o", "97s+", "86s+", "76s", "65s"],
        callRange: [],
        raiseRange: [],
        thresholdText: "Shove ~48% of hands: 22+, Any Ace (A2+), K2s+, K7o+, Q5s+, Q9o+, J7s+, J9o+, T7s+, 97s+, 86s+, 76s, 65s.",
        explanations: {
            SHOVE: "At 10 BB on the Button with a BB ante, you have massive fold equity against only two players. Jamming wide prints chips uncontested.",
            FOLD: "Even on the Button at 10 BB, disconnected low offsuit cards (like J4o or 83o) have terrible equity when called and should be folded."
        }
    },
    {
        id: "10bb_bb_vs_sb_shove",
        stack: 10,
        mode: "VS_OPEN",
        position: "BB",
        prompt: "Folded to SB (10 BB), who goes All-In. You are in the BB with 10 BB.",
        availableActions: ["FOLD", "CALL"],
        shoveRange: [],
        callRange: ["22+", "A2s+", "A2o+", "K4s+", "K8o+", "Q7s+", "QTo+", "J8s+", "JTo", "T8s+"],
        raiseRange: [],
        thresholdText: "Call ~42% of hands: 22+, Any Ace, K4s+, K8o+, Q7s+, QTo+, J8s+, JTo, T8s+.",
        explanations: {
            CALL: "Because the SB is shoving over 50% of hands and you already have 1 BB + 1 BB ante invested, you are getting great pot odds to call off wide.",
            FOLD: "You are getting great pot odds in the BB, but hands below K8o/QTo/J8s are still behind SB's wide shoving range and must be folded."
        }
    },
    // ==========================================
    // 15 BB STACK SCENARIOS
    // ==========================================
    {
        id: "15bb_lj_rfi",
        stack: 15,
        mode: "RFI",
        position: "LJ",
        prompt: "Folded to you in the Lojack (5 players behind) with 15 BB.",
        availableActions: ["FOLD", "RAISE", "SHOVE"],
        shoveRange: ["22", "33", "44", "55", "A2s", "A3s", "A4s", "A5s", "ATo", "AJo", "KQo"],
        raiseRange: ["66+", "A6s+", "AQo+", "KTs+", "QJs", "JTs"],
        callRange: [],
        thresholdText: "Open-Shove: 22-55, A2s-A5s, ATo-AJo, KQo. Min-Raise: 66+, A6s+, AQo+, KTs+, QJs, JTs.",
        explanations: {
            SHOVE: "Hands like 22-55, A2s-A5s, and ATo-AJo have great blockers or pair equity, but play poorly post-flop out of position—shoving denies equity cleanly.",
            RAISE: "Premium pairs (66+), strong suited aces (A6s+), and AQo+ want action. Min-raising keeps worse hands in and induces 3-bet shoves from behind.",
            FOLD: "From the Lojack with 5 players behind, marginal hands like K9o, QTo, or A8o are too weak to open-raise or risk 15 BB."
        }
    },
    {
        id: "15bb_co_rfi",
        stack: 15,
        mode: "RFI",
        position: "CO",
        prompt: "Folded to you in the Cutoff with 15 BB.",
        availableActions: ["FOLD", "RAISE", "SHOVE"],
        shoveRange: ["22", "33", "44", "55", "66", "A2s", "A3s", "A4s", "A5s", "A7o", "A8o", "A9o", "KTs", "QTs", "JTs"],
        raiseRange: ["77+", "A6s+", "ATo+", "KJs+", "KQo", "QJs", "K9s", "Q9s", "J9s", "T8s+", "98s", "87s"],
        callRange: [],
        thresholdText: "Open-Shove: 22-66, A2s-A5s, A7o-A9o, KTs-JTs. Min-Raise: 77+, A6s+, ATo+, KJs+, KQo, QJs, and suited connectors (87s+).",
        explanations: {
            SHOVE: "Vulnerable pairs (22-66) and offsuit Aces (A7o-A9o) hate getting 3-bet off their equity, so open-shoving 15 BB maximizes fold equity.",
            RAISE: "Monsters (77+, ATo+, A6s+) min-raise to induce bluffs, while suited connectors (87s-T9s) min-raise because they can easily fold to a 3-bet jam.",
            FOLD: "Hands outside the threshold (like K7o, Q8o, or J6s) don't have enough playability or blocker value to profitably open from the Cutoff."
        }
    },
    {
        id: "15bb_btn_vs_hj_open",
        stack: 15,
        mode: "VS_OPEN",
        position: "BTN",
        prompt: "HJ (30 BB) min-raises to 2 BB. Folded to you on the Button with 15 BB.",
        availableActions: ["FOLD", "CALL", "SHOVE"],
        shoveRange: ["66+", "A9s+", "ATo+", "KQs"],
        callRange: ["A5s", "A4s", "KJs", "QJs", "JTs", "T9s"],
        raiseRange: [],
        thresholdText: "3-Bet Shove: 66+, A9s+, ATo+, KQs. Flat Call: Suited broadways (KJs-T9s) & A4s-A5s.",
        explanations: {
            SHOVE: "15 BB is the golden re-shove stack. Hands like 66+ and ATo+ are strong enough to get called by worse or force the 2 BB opener to fold, picking up 4.5 BB.",
            CALL: "Suited broadways and wheel aces (A4s-A5s) play great in position post-flop with good pot odds, without risking your tournament life against HJ's top range.",
            FOLD: "Against an early/middle position open like HJ, offsuit Aces below ATo (like A8o) and weak pairs are too dominated when called. Disciplined fold."
        }
    },
    {
        id: "15bb_bb_vs_btn_open",
        stack: 15,
        mode: "VS_OPEN",
        position: "BB",
        prompt: "BTN (35 BB) min-raises to 2 BB. SB folds. You are in the BB with 15 BB.",
        availableActions: ["FOLD", "CALL", "SHOVE"],
        shoveRange: ["22+", "A2s+", "A7o+", "KTs+", "KJo+", "QJs"],
        callRange: ["A2o", "A3o", "A4o", "A5o", "A6o", "K2s", "K3s", "K4s", "K5s", "K6s", "K7s", "K8s", "K9s", "K9o", "KTo", "Q5s+", "Q9o+", "J7s+", "J9o+", "T7s+", "T9o", "97s+", "86s+", "75s+", "65s", "54s"],
        raiseRange: [],
        thresholdText: "3-Bet Shove: 22+, A2s+, A7o+, KTs+, KJo+, QJs. Defend Call: Almost all suited hands, A2o-A6o, K9o+, Q9o+, J9o+, T9o.",
        explanations: {
            SHOVE: "Button opens very wide (~45%+). Any pair (22+), any suited Ace, and A7o+ can profitably 3-bet shove for value and fold equity.",
            CALL: "Getting 3.5-to-1 pot odds closing the action, you should defend almost all suited hands and connected offsuit cards rather than over-folding.",
            FOLD: "Even getting great pot odds in the BB, disconnected offsuit trash (like J4o or 93o) realizes too little equity out of position."
        }
    },
    // ==========================================
    // 25 BB STACK SCENARIOS
    // ==========================================
    {
        id: "25bb_btn_rfi",
        stack: 25,
        mode: "RFI",
        position: "BTN",
        prompt: "Folded to you on the Button with 25 BB.",
        availableActions: ["FOLD", "RAISE", "SHOVE"],
        shoveRange: ["22", "33", "44", "A2o", "A3o", "A4o", "A5o", "A6o"],
        raiseRange: ["55+", "A2s+", "A7o+", "K2s+", "K8o+", "Q4s+", "Q9o+", "J6s+", "J9o+", "T6s+", "T8o+", "96s+", "98o", "86s+", "75s+", "65s", "54s"],
        callRange: [],
        thresholdText: "Open-Shove: 22-44, A2o-A6o. Min-Raise: ~46% of hands (55+, A2s+, A7o+, K2s+, K8o+, Q4s+, Q9o+, J6s+, suited connectors).",
        explanations: {
            SHOVE: "At 25 BB on the Button, small pairs (22-44) and weak offsuit Aces (A2o-A6o) make tricky open-shoves that deny equity from the blinds without playing difficult flops.",
            RAISE: "With 25 BB, you have plenty of room to min-raise a wide ~46% Button range, apply post-flop pressure, and fold your weak opens if 3-bet.",
            FOLD: "Hands below K8o, Q9o, or J6s are too weak to open even from the Button—let them go and wait for a better spot."
        }
    },
    {
        id: "25bb_btn_vs_co_open",
        stack: 25,
        mode: "VS_OPEN",
        position: "BTN",
        prompt: "Cutoff (40 BB) min-raises to 2 BB. You are on the Button with 25 BB.",
        availableActions: ["FOLD", "CALL", "RAISE", "SHOVE"],
        shoveRange: ["77", "88", "99", "TT", "AJo", "AQo", "ATs", "AJs", "KQs"],
        raiseRange: ["JJ+", "AKs", "AKo", "A5s", "A4s", "K9s", "Q9s"],
        callRange: ["22", "33", "44", "55", "66", "A2s", "A3s", "A6s", "A7s", "A8s", "A9s", "KTs", "KJs", "QTs", "QJs", "JTs", "T9s", "98s", "87s"],
        thresholdText: "3-Bet Shove: 77-TT, AJo-AQo, ATs-AJs, KQs. Non-All-In 3-Bet (to ~5.5 BB): JJ+, AK + polar bluffs (A4s-A5s, K9s, Q9s). Call: 22-66 & suited connectors.",
        explanations: {
            SHOVE: "At 25 BB, jamming medium pairs (77-TT) and strong broadways (AJo-AQo, ATs-AJs, KQs) denies equity cleanly so you don't get outdrawn on scary flops.",
            RAISE: "With monsters (JJ+, AK), you want to 3-bet small (~5.5 BB) to keep Cutoff's bluffs in—balanced with blocker bluffs like A4s-A5s.",
            CALL: "Small pairs (22-66) and suited connectors (87s-QJs) have great implied odds in position and play smoothly as flat calls.",
            FOLD: "Offsuit broadways like KJo/QJo and weak offsuit Aces (ATo and below) are dominated by Cutoff's continuing range—easy fold."
        }
    },
    {
        id: "25bb_sb_vs_btn_limp",
        stack: 25,
        mode: "VS_LIMP",
        position: "SB",
        prompt: "Button (25 BB) open-limps for 1 BB. You are in the Small Blind with 25 BB.",
        availableActions: ["FOLD", "CALL", "RAISE", "SHOVE"],
        shoveRange: ["22", "33", "44", "55", "A7o", "A8o", "A9o", "KTo", "KJo"],
        raiseRange: ["66+", "A8s+", "ATo+", "KTs+", "KQo", "QTs+", "JTs"],
        callRange: ["A2s", "A3s", "A4s", "A5s", "A6s", "K6s", "K7s", "K8s", "K9s", "Q8s", "Q9s", "J8s", "J9s", "T8s", "T9s", "98s", "87s", "76s", "65s"],
        thresholdText: "Iso-Shove: 22-55, A7o-A9o, KTo-KJo. Iso-Raise (to 3.5 BB): 66+, A8s+, ATo+, KTs+, KQo, QTs+. Complete (0.5 BB): Suited hands.",
        explanations: {
            SHOVE: "Button's limp range is capped (rarely strong hands). Iso-shoving 22-55 and A7o-A9o picks up 3.5 BB immediately without playing out of position.",
            RAISE: "Strong linear hands (66+, ATo+, KTs+) should iso-raise to ~3.5 BB to build a pot against a weak, capped range.",
            CALL: "Completing for just 0.5 BB extra with suited hands (like 87s or K7s) gives you amazing pot odds to flop flushes and straights.",
            FOLD: "Even for 0.5 BB more, weak disconnected offsuit hands (like J5o or 94o) are reverse-implied-odds traps out of position."
        }
    },
    {
        id: "25bb_bb_vs_co_open_btn_call",
        stack: 25,
        mode: "VS_OPEN",
        position: "BB",
        prompt: "CO (30 BB) min-raises to 2 BB, BTN (25 BB) calls. You are in the BB with 25 BB.",
        availableActions: ["FOLD", "CALL", "SHOVE"],
        shoveRange: ["77+", "AJs+", "AQo+", "KQs"],
        callRange: ["22", "33", "44", "55", "66", "A2s", "A3s", "A4s", "A5s", "A6s", "A7s", "A8s", "A9s", "ATs", "ATo", "AJo", "K7s+", "KJo+", "Q8s+", "QJo", "J8s+", "JTo", "T8s+", "97s+", "86s+", "75s+", "65s", "54s"],
        raiseRange: [],
        thresholdText: "Squeeze Shove: 77+, AJs+, AQo+, KQs. Multiway Call: 22-66, A2s-ATs, ATo-AJo, suited connectors, and broadways.",
        explanations: {
            SHOVE: "With 7.5 BB already in the middle (CO raise + BTN call + blinds + ante), squeezing 77+, AJs+, AQo+, and KQs is a massive chip-winning play.",
            CALL: "You are getting over 5-to-1 pot odds closing the action. Small pairs and suited connectors have huge implied odds multiway.",
            FOLD: "In a multiway pot out of position, weak offsuit hands (like K9o, Q9o, or A7o) get dominated easily—let them go."
        }
    },
    // ==========================================
    // ICM / FINAL TABLE BUBBLE SCENARIOS
    // ==========================================
    {
        id: "15bb_icm_bubble_bb_vs_btn",
        stack: 15,
        mode: "ICM",
        position: "BB",
        prompt: "Stone Money Bubble! Chip Leader on BTN (45 BB) shoves All-In. Two micro-stacks have 3 BB. You are in the BB with 15 BB.",
        availableActions: ["FOLD", "CALL"],
        shoveRange: [],
        callRange: ["QQ+", "AKs"],
        raiseRange: [],
        thresholdText: "ICM Bubble Call (~2.5%): QQ+, AKs ONLY. (In Chip-EV you would call ~25% including 66+, A9s+, ATo+, KQs).",
        explanations: {
            CALL: "Only QQ+ and AKs have enough raw equity to risk busting right before the money when two 3 BB short stacks are about to blind out.",
            FOLD: "Massive ICM discipline! Normally 99, TT, JJ, AQo, or AKo are snap-calls at 15 BB, but busting on the bubble costs huge equity when two micro-stacks are hanging on."
        }
    },
    {
        id: "25bb_icm_bubble_med_vs_cl",
        stack: 25,
        mode: "ICM",
        position: "HJ",
        prompt: "Stone Money Bubble! Chip Leader UTG (60 BB) min-raises to 2 BB. Two players have 2 BB. You are in HJ with 25 BB.",
        availableActions: ["FOLD", "CALL", "RAISE", "SHOVE"],
        shoveRange: ["QQ+", "AKs"],
        raiseRange: ["KK+"],
        callRange: ["TT", "JJ", "AQs", "AKo"],
        thresholdText: "ICM Bubble Strategy: Only 3-bet/shove QQ+ & AKs. Flat call TT-JJ, AQs, AKo to pot-control. Fold everything else.",
        explanations: {
            SHOVE: "On the stone money bubble with two 2 BB stacks about to blind out, only QQ+ and AKs can risk playing for stacks against the Chip Leader.",
            RAISE: "With KK and AA, a small 3-bet induces the Chip Leader to bluff-shove while keeping your tournament life completely safe.",
            CALL: "Hands like TT, JJ, AQs, and AKo are too strong to fold, but flat-calling in position keeps the pot small so you don't bubble against AA/KK.",
            FOLD: "Against a Chip Leader abusing the stone money bubble, medium pairs (22-99) and suited connectors are bubble traps—fold your way into the money!"
        }
    },
    {
        id: "25bb_icm_ft_btn_bully",
        stack: 25,
        mode: "ICM",
        position: "BTN",
        prompt: "Final Table Bubble (10 left, 9 make FT). You are Chip Leader on BTN (25 BB). SB (14 BB) and BB (16 BB) are medium stacks.",
        availableActions: ["FOLD", "RAISE", "SHOVE"],
        shoveRange: ["22+", "A2s+", "A2o+", "K2s+", "K6o+", "Q4s+", "Q8o+", "J6s+", "J8o+", "T6s+", "T8o+", "96s+", "98o", "86s+", "75s+", "65s", "54s"],
        raiseRange: [],
        thresholdText: "ICM Bully Shove (~55% of hands): 22+, Any Ace, K2s+, K6o+, Q4s+, Q8o+, J6s+, suited connectors.",
        explanations: {
            SHOVE: "Maximum ICM pressure! Because SB and BB have medium stacks and cannot call off without risking a catastrophic Final Table bubble bust, you can profitably shove over half the deck.",
            FOLD: "Even when abusing the Final Table bubble as chip leader, bottom-of-the-barrel offsuit trash (like 83o or J3o) lacks blocker value—save your chips for the next hand."
        }
    },
    {
        id: "15bb_icm_ft_bubble_reshove",
        stack: 15,
        mode: "ICM",
        position: "BTN",
        prompt: "Final Table Bubble (10 left, 9 make FT). Chip Leader in CO (55 BB) min-raises to 2 BB. You are on BTN with 15 BB.",
        availableActions: ["FOLD", "CALL", "SHOVE"],
        shoveRange: ["88+", "AJs+", "AQo+"],
        callRange: ["KQs", "AQs"],
        raiseRange: [],
        thresholdText: "ICM Re-Shove (~5.5%): 88+, AJs+, AQo+. Fold 66-77, A9s-ATs, ATo-AJo (all Chip-EV re-shoves!).",
        explanations: {
            SHOVE: "Even though Chip Leader is opening wide, busting 10th on the Final Table bubble carries a massive risk premium. Only 88+, AJs+, and AQo+ are strong enough to re-jam.",
            CALL: "In rare spots where you want to realize equity in position without risking your entire 15 BB preflop on the FT bubble, KQs can flat cautiously.",
            FOLD: "Crucial ICM adjustment! Normally 66, 77, ATo, and AJo are slam-dunk 15 BB re-shoves against a Cutoff open, but right on the FT bubble they lose tournament equity."
        }
    },
    {
        id: "10bb_icm_ft_utg_shove",
        stack: 10,
        mode: "ICM",
        position: "UTG",
        prompt: "Final Table (6 left, big pay jumps). First to act UTG with 10 BB. Two other players have 4 BB and 5 BB.",
        availableActions: ["FOLD", "SHOVE"],
        shoveRange: ["77+", "AJs+", "AQo+", "KQs"],
        callRange: [],
        raiseRange: [],
        thresholdText: "ICM UTG Shove (~7.5%): 77+, AJs+, AQo+, KQs. (In Chip-EV you would shove 55+, A8s+, ATo+, KTs+).",
        explanations: {
            SHOVE: "With two micro-stacks (4 BB and 5 BB) about to bust and ladder you up two pay jumps, you must tighten your UTG shove to 77+, AJs+, AQo+, and KQs.",
            FOLD: "Disciplined ICM fold! Hands like 55, 66, A9s, or ATo are profitable shoves in Chip-EV, but at a Final Table with two 4-5 BB stacks, busting in 6th is too costly."
        }
    },
    {
        id: "10bb_icm_ft_co_vs_hj_shove",
        stack: 10,
        mode: "ICM",
        position: "CO",
        prompt: "Final Table (6 left). HJ (22 BB) shoves All-In. Two players behind you have 5 BB. You are in the CO with 10 BB.",
        availableActions: ["FOLD", "CALL"],
        shoveRange: [],
        callRange: ["TT+", "AQs+", "AKo"],
        raiseRange: [],
        thresholdText: "ICM Re-Call (~4.5%): TT+, AQs+, AKo. Fold 77-99, AJs, AQo, KQs.",
        explanations: {
            CALL: "With 10 BB and two 5 BB stacks waiting to ladder you up, TT+, AQs+, and AKo are the only hands strong enough to risk busting in 6th place.",
            FOLD: "In a normal spot at 10 BB, 88, 99, AQo, and AJs are easy calls. Here, laddering past the two 5 BB stacks makes folding the higher-dollar play."
        }
    },
    {
        id: "15bb_icm_ft_sb_vs_co",
        stack: 15,
        mode: "ICM",
        position: "SB",
        prompt: "Final Table (5 left, big pay jumps). CO (35 BB) shoves All-In. BTN has 4 BB, BB has 6 BB. You are in the SB with 15 BB.",
        availableActions: ["FOLD", "CALL"],
        shoveRange: [],
        callRange: ["JJ+", "AKs", "AKo"],
        raiseRange: [],
        thresholdText: "ICM Call (~3.5%): JJ+, AK. Fold medium pairs (77-TT) and AQo/AJs.",
        explanations: {
            CALL: "With two shorter stacks (4 BB and 6 BB) likely to bust before you and ladder you up two pay jumps, you can only risk your stack with JJ+ and AK.",
            FOLD: "Great ICM fold. Even strong hands like TT, 99, or AQo are massive chip-EV calls here, but under Final Table pay-jump pressure they become clear folds."
        }
    },
    {
        id: "15bb_icm_ft_sb_cover_bb",
        stack: 15,
        mode: "ICM",
        position: "SB",
        prompt: "Final Table (5 left). Folded to you in SB (28 BB effective, 15 BB vs BB). You cover BB (15 BB), and BTN has 5 BB.",
        availableActions: ["FOLD", "RAISE", "SHOVE"],
        shoveRange: ["22+", "A2s+", "A2o+", "K2s+", "K4o+", "Q2s+", "Q7o+", "J4s+", "J8o+", "T6s+", "T8o+", "96s+", "98o", "85s+", "75s+", "64s+", "54s"],
        raiseRange: [],
        thresholdText: "ICM Cover Shove (~65% of hands): 22+, Any Ace, K2s+, K4o+, Q2s+, Q7o+, J4s+, suited connectors.",
        explanations: {
            SHOVE: "Because you cover the Big Blind and a 5 BB short stack is still alive, BB can practically only call TT+/AQ+. You can profitably shove ~65% of hands to print free chips!",
            FOLD: "Even when putting maximum ICM pressure on a covered Big Blind, bottom-of-the-deck disconnected junk like 72o or 93o should still be folded."
        }
    },
    {
        id: "25bb_icm_ft_call_reshove",
        stack: 25,
        mode: "ICM",
        position: "CO",
        prompt: "Final Table (4 left, huge pay jumps). You (25 BB) min-raise CO to 2 BB. SB (14 BB) 3-bet shoves All-In. BB has 6 BB.",
        availableActions: ["FOLD", "CALL"],
        shoveRange: [],
        callRange: ["TT+", "AQs+", "AKo"],
        raiseRange: [],
        thresholdText: "ICM Call-Off (~4.5%): TT+, AQs+, AKo. Fold 77-99, AJs, AQo, KQs after min-raising.",
        explanations: {
            CALL: "After min-raising 2 BB, you are getting decent pot odds, but with a 6 BB short stack at the table and massive 4-handed pay jumps, only TT+, AQs+, and AKo can call off.",
            FOLD: "Great discipline! In Chip-EV, min-raise/folding 88, 99, AQo, or AJs against a 14 BB shove is a mistake—but with a 6 BB short stack in 4-handed ICM, folding saves huge money."
        }
    },
    {
        id: "10bb_icm_ft_sb_shove_vs_bb",
        stack: 10,
        mode: "ICM",
        position: "SB",
        prompt: "Final Table (4 left, huge pay jumps). Folded to you in SB (10 BB). BB has 11 BB, while BTN has 3 BB.",
        availableActions: ["FOLD", "SHOVE"],
        shoveRange: ["22+", "A2s+", "A2o+", "K2s+", "K4o+", "Q2s+", "Q7o+", "J4s+", "J8o+", "T6s+", "T8o+", "96s+", "98o", "85s+", "75s+", "64s+", "54s"],
        callRange: [],
        thresholdText: "ICM Shove (~65% of hands): 22+, Any Ace, Any King (K4o+), Q2s+, Q7o+, J4s+, suited connectors.",
        explanations: {
            SHOVE: "Because BB covers you by just 1 BB and BTN only has 3 BB, BB is handcuffed and can practically only call JJ+/AK. You can jam ~65% of hands profitably!",
            FOLD: "Even when BB is in a tight ICM vise, complete disconnected junk like 72o or 93o should still be folded."
        }
    },
    {
        id: "10bb_icm_ft_3handed_bb_call",
        stack: 10,
        mode: "ICM",
        position: "BB",
        prompt: "Final Table (3-Handed, massive pay jump to 2nd). SB (22 BB) shoves All-In. BTN has 4 BB. You are in BB with 10 BB.",
        availableActions: ["FOLD", "CALL"],
        shoveRange: [],
        callRange: ["55+", "A7s+", "A9o+", "KJs+", "KQo"],
        raiseRange: [],
        thresholdText: "ICM 3-Handed BB Call (~14%): 55+, A7s+, A9o+, KJs+, KQo. (In Chip-EV you would call ~42% including 22+, any Ace, K8o+).",
        explanations: {
            CALL: "SB is shoving almost any two cards to abuse the pay jump, so 55+, A7s+, A9o+, and KJs+ are strong enough to call off and double up.",
            FOLD: "Even though SB is shoving super wide, busting 3rd while BTN sits on 4 BB costs massive prize equity—tighten up and fold weak Aces (A2o-A8o) and small pairs (22-44)."
        }
    }

];
