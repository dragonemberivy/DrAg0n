/* DRAG0N MURDER MYSTERY 2.0 — 6 Hard Cases • Interactive Room • 4-Part Accusation */
(function() {
  const C = (id, x, y, icon, object, title, detail, isDecoy = false) => ({ id, x, y, icon, object, title, detail, isDecoy });
  const S = (id, name, role, icon, color, alibi, breakClue, bluffResponse, confession) => ({ id, name, role, icon, color, alibi, breakClue, bluffResponse, confession });

  const CASES = [
    {
      id: 'conservatory', title: 'The Midnight Conservatory', setting: 'Vance Manor — Locked Glasshouse', difficulty: 'HARD', color: '#38bdf8', rewardDC: 200, rewardXP: 240, victim: 'Lord Alistair Vance',
      summary: 'At 11:45 PM, Lord Vance collapsed beside the glass fountain. The conservatory door was latched from outside. Several guests lied about small things—separate innocent secrets from the killer.',
      roomTheme: { bg: 'linear-gradient(135deg,#0b1922,#102a2e)', grid: 'rgba(56,189,248,0.12)', accent: '#38bdf8', label: 'CONSERVATORY FLOORPLAN' },
      solution: { culprit: 'evelyn', weapon: 'Silver Letter Opener', motive: 'Hidden Debt & Will Forgery', keyClue: 'c2' },
      weapons: ['Silver Letter Opener', 'Bitter Nightshade Tea', 'Bronze Candlestick', 'Silk Scarf', 'Brass Pruning Shears'],
      motives: ['Hidden Debt & Will Forgery', 'Stolen Family Necklace', 'Rival Business Deal', 'Old Childhood Grudge', 'Forbidden Romance'],
      clues: [
        C('c1',22,34,'🌿','Orchid Pot','Shallow Heel Impression','A size 7 narrow heel mark pressed into wet soil. A smudge of dark crimson wax—not paint—sits on the rim.'),
        C('c2',76,26,'📜','Iron Grate','Charred Will Addendum','Half-burned page reads: “Effective dawn, all partnership shares held by E. Sterling are revoked and audited.”'),
        C('c3',82,72,'🗡️','Velvet Case','Empty Pantry Case','The silver letter opener is gone. Faint oily polish on the hinge matches leather riding gloves.'),
        C('c4',30,74,'🍵','Tea Tray','Chamomile Cup (Clean)','Lab strip confirms ZERO nightshade. A red-herring note claims the tea smelled bitter, but it was burnt honey.'),
        C('c5',52,22,'🕰️','Marble Rail','Cracked Pocket Watch','Stopped at 11:42 PM. Engraving reads “J.V.”—but the glass shattered from the inside, meaning it was dropped earlier during a fall.'),
        C('c6',50,54,'✉️','Fountain Ledge','Crimson-Stamped Notice','An overdue gambling marker sealed with crimson wax—the same wax found on the shattered orchid pot.'),
        C('c7',16,60,'🔑','Drain Cover','Spare Shed Key','Rusted key belonging to the gardener’s shed. Thick cobwebs prove it hasn’t been turned in weeks.',true),
        C('c8',66,66,'🕯️','Candle Stand','Tilted Brass Sconce','Unlit candlestick tipped sideways. Cold wax drips only vertically—no sign it was swung as a weapon.',true)
      ],
      suspects: [
        S('evelyn','Evelyn Sterling','Business Partner','👩‍💼','#ec4899','“I wrote letters in the Fireplace Hall all night using blue ink—never crimson wax—and Lord Vance promised to renew my contract at dawn.”','c2','“That proves nothing about me. Check the other guests’ sloppy stories before accusing me.”','“Fine! He was auditing my shares and turning me in over those debts! I slipped through the pantry with the letter opener and confronted him at 11:40!”'),
        S('marcus','Dr. Marcus Hale','Family Physician','👨‍⚕️','#34d399','“Yes, I keep nightshade in my medical bag for research, and I poured his tea at 10:30 PM. Still, I swear it was harmless.”','c4','“My medical notes account for every minute after 10:30. That clue doesn’t contradict me.”','“See? The lab strip proved it was clean—burnt honey! I lied earlier about forgetting the tea kettle, nothing more.”'),
        S('julian','Julian Vance','Estranged Nephew','🧑‍🎨','#fbbf24','“I argued with Alistair at 11:00 PM about my inheritance and stormed out. I don’t know why my watch is near the fountain.”','c5','“You’re stretching. My watch fell on the marble rail when I tripped arguing—doesn’t make me a killer.”','“I admit I came back at 11:30 hoping to apologize, tripped, and ran when I heard the door slam. I didn’t hurt him!”'),
        S('clara','Clara Beaumont','Head Gardener','👩‍🌾','#a855f7','“I locked the shed at 9:30 PM. I’m angry he threatened to fire me, sure, but I only wear heavy flat mud boots.”','c1','“Nothing there points to my flat work boots, detective.”','“Those narrow heel marks aren’t mine! Wait—crimson wax on the rim? Only Evelyn seals letters with crimson wax!”')
      ]
    },
    {
      id: 'express', title: 'The Starlight Express', setting: 'Alpine Sleeper Car 4 — Blizzard Stop', difficulty: 'HARD', color: '#c084fc', rewardDC: 250, rewardXP: 300, victim: 'Conductor Victor Moretti',
      summary: 'A whiteout stalls the midnight train. Conductor Moretti dies inside Car 4. The espresso smells bitter, the wrench is missing, and two passengers boarded under fake names.',
      roomTheme: { bg: 'linear-gradient(135deg,#16112b,#1e1b4b)', grid: 'rgba(192,132,252,0.12)', accent: '#c084fc', label: 'SLEEPER CAR 4 FLOORPLAN' },
      solution: { culprit: 'dante', weapon: 'Poisoned Espresso', motive: 'Smuggled Painting Exposed', keyClue: 'e3' },
      weapons: ['Poisoned Espresso', 'Steel Wrench', 'Heavy Luggage Strap', 'Glass Decanter', 'Ice Pick'],
      motives: ['Smuggled Painting Exposed', 'Ticket Refund Dispute', 'Inherited Rail Shares', 'Blackmail Over Letters', 'Missed Connection'],
      clues: [
        C('e1',24,40,'☕','Service Tray','Violet-Rimmed Cup','Traces of fast-acting sedative dissolved in dark roast espresso. Two sets of prints—waiter and someone wearing silk gloves.'),
        C('e2',76,30,'🖼️','Overhead Rack','Canvas Tube','Rolled museum portrait stamped “MISSING — MILAN.” Wrapped inside a monogrammed trench coat.'),
        C('e3',80,74,'🧪','Chess Box','Hollow King Vial','An empty violet glass dropper concealed inside a carved chess king inside Cabin 2B.'),
        C('e4',18,74,'🔧','Coal Bin','Oiled Steel Wrench','Clean of blood. Thick soot matches the frozen exterior brake valve.'),
        C('e5',48,24,'📋','Desk Blotter','Customs Telegram','Drafted by Moretti: “Hold Cabin 2B at border—suspected art smuggling.”'),
        C('e6',52,62,'🎟️','Floor Vent','Smudged Pass Stub','Ticket #441 was altered with wet ink to mask the passenger’s real surname.'),
        C('e7',35,30,'🎻','Case Latch','Snapped Rosin Block','Crushed violin rosin dust—harmless, though its sharp smell initially fooled witnesses.',true),
        C('e8',64,48,'🧣','Seat Cushion','Wool Scarf Thread','Common gray wool sold at every station kiosk. Not unique to any suspect.',true)
      ],
      suspects: [
        S('dante','Dante Russo','Art Collector (Cabin 2B)','🕴️','#a855f7','“I bought espresso strictly for myself and never touched poison. I don’t even play chess or carry vials.”','e3','“Circumstantial nonsense! Half the train drinks espresso and carries coats.”','“My chess king vial?! Damn it—Moretti sent that telegram about the painting! I slipped the drops into his cup when the generator flickered!”'),
        S('nadia','Nadia Chen','Investigative Journalist','👩‍💻','#38bdf8','“Okay, I used a pen-name on my ticket so nobody would dodge my interview—I was chasing a story on art thieves!”','e6','“A fake press pass doesn’t poison someone’s coffee!”','“I forged my press ticket to investigate Russo—not Moretti! I saw him sneaking toward Car 4 with a tray!”'),
        S('tomas','Tomas Novak','Chief Engineer','👷','#fbbf24','“I argued with Victor about brake safety at 11:15, then stayed outside thawing the valve.”','e4','“My wrench wasn’t even near the conductor’s desk.”','“Clean soot, zero blood! I was outside freezing in the snowdrift the whole time.”'),
        S('sofia','Sofia Laurent','Concert Violinist','🎻','#f472b6','“I returned to my berth at 10:00 PM. Yes, I dropped rosin near the corridor, which smelled bitter.”','e1','“Why are you pressing me with that? Watch the silk gloves on that tray!”','“I saw Dante wearing silk gloves outside Car 4 carrying that exact violet-rimmed espresso cup!”')
      ]
    },
    {
      id: 'arcade', title: 'Shadows of the Obsidian Arcade', setting: 'DrAg0n Cyber Finals Stage', difficulty: 'VERY HARD', color: '#ec4899', rewardDC: 300, rewardXP: 360, victim: 'Champion Kairos',
      summary: 'Two minutes before the Finals, a targeted blackout hits the arena and Kairos is knocked unconscious inside the vault room. Admin logs were spoofed and two keycards are missing.',
      roomTheme: { bg: 'linear-gradient(135deg,#1b0b24,#0f172a)', grid: 'rgba(236,72,153,0.14)', accent: '#ec4899', label: 'OBSIDIAN ARENA MAP' },
      solution: { culprit: 'vex', weapon: 'Overclocked EMP Gauntlet', motive: 'Rigged Tournament Bracket', keyClue: 'a3' },
      weapons: ['Overclocked EMP Gauntlet', 'Carbon Trophy Stand', 'Loose Power Cable', 'Laser Pointer Rig', 'Weighted Controller'],
      motives: ['Rigged Tournament Bracket', 'Unpaid Prize Split', 'Deleted Save File', 'Stolen Sponsor Deal', 'Sabotaged Stream'],
      clues: [
        C('a1',50,30,'⚡','Main Stage','Radial Arc Burn','Concentric scorch ring matching a compact directional EMP emitter—not a wall breaker overload.'),
        C('a2',20,28,'💾','Control Terminal','Spoofed Bracket Log','Timestamp 9:58 PM: bracket overwritten via local terminal #2 using badge ID 09.'),
        C('a3',82,28,'🧤','Locker #9','Charred Copper Glove','Copper-mesh gauntlet concealed under practice towels—copper burn matches the exact arc radius on stage.'),
        C('a4',78,74,'🏆','Trophy Case','Untouched Stand','Laser alarm never broke inside the glass vault; dust coating is intact.'),
        C('a5',22,72,'🧋','Snack Kiosk','Verified Receipt','Camera + receipt confirm Mia bought boba at 9:57 PM three floors away.'),
        C('a6',50,72,'🔑','Server Rack','Cloned Keycard Note','Kairos hid a backup drive: “Caught VEX_09 rewriting brackets. Exposing after Finals.”'),
        C('a7',35,50,'🔌','Floor Hatch','Spare HDMI Cable','Unplugged display wire—harmless spare left by setup crew.',true),
        C('a8',66,48,'🥤','VIP Table','Spilled Energy Can','Sticky ring on the desk from earlier practice scrims.',true)
      ],
      suspects: [
        S('vex','Vex Kuro','Rival Finalist','🕶️','#ec4899','“Someone spoofed my tag! I don’t even own copper-mesh gear or know what an EMP gauntlet looks like.”','a3','“Nice try, detective. That doesn’t link me to the stage pulse.”','“Fine! Kairos was exposing my bracket rewrite! I hid my overclocked EMP glove in locker #9 after triggering it in the blackout!”'),
        S('mia','Mia Volt','Stream Host','🎧','#38bdf8','“I left the stage at 9:52 to grab drinks because I was nervous—check the kiosk timestamp!”','a5','“Why interrogate me? I wasn’t even on that floor!”','“9:57 PM on camera! I’m loud on stream, not a saboteur!”'),
        S('nyx','Nyx Sterling','Security Lead','🛡️','#34d399','“I did silence one false vault alert at 9:40 because a cable slipped—nothing was stolen from the trophy stand.”','a4','“The trophy glass stayed sealed the entire night.”','“Check the dust on that stand—no one swung it!”'),
        S('orion','Orion Flux','Sound Technician','🎛️','#fbbf24','“I kept badge #09 on my desk earlier and walked away for five minutes—someone must’ve swiped it.”','a1','“I wire speakers, not military-grade arc pulses!”','“That radial scorch mark isn’t a tripped breaker—it’s a custom directional EMP!”')
      ]
    },
    {
      id: 'museum', title: 'The Sunken Glass Museum', setting: 'Underwater Oceanarium Gala', difficulty: 'EXPERT', color: '#06b6d4', rewardDC: 350, rewardXP: 420, victim: 'Curator Helena Brooks',
      summary: 'Beneath 40 feet of glowing shark tanks, Curator Brooks is found dead beside the empty Abyssal Pearl pedestal. Flood alarms triggered briefly at 10:12 PM.',
      roomTheme: { bg: 'linear-gradient(135deg,#042f2e,#082f49)', grid: 'rgba(6,182,212,0.14)', accent: '#06b6d4', label: 'AQUARIUM TUNNEL MAP' },
      solution: { culprit: 'selene', weapon: 'Pressurized Harpoon Dart', motive: 'Swapped Counterfeit Pearl', keyClue: 'm3' },
      weapons: ['Pressurized Harpoon Dart', 'Broken Coral Sculpture', 'Oxygen Tank Valve', 'Electric Eel Prod', 'Heavy Dive Weight'],
      motives: ['Swapped Counterfeit Pearl', 'Museum Budget Cuts', 'Denied Promotion', 'Insurance Fraud', 'Ancient Family Claim'],
      clues: [
        C('m1',50,24,'🦪','Glass Pedestal','Synthetic Resin Dust','The “pearl” left behind is a painted resin replica—swapped minutes before the gala.'),
        C('m2',18,36,'🌡️','Pump Panel','Manual Valve Override','Flood warning at 10:12 PM was triggered manually from the VIP balcony, not a real leak.'),
        C('m3',82,62,'🎯','Maintenance Locker','CO₂ Dart Cartridge','Spent miniature CO₂ cylinder with tiny diamond-dust scratches matching Selene’s ring.'),
        C('m4',24,74,'⚓','Dive Rack','Untouched Dive Weights','All 12 iron weights hang neatly in exact order, dry and dusted.'),
        C('m5',76,26,'📑','Curator Clipboard','Appraisal Alert','Helena flagged: “Abyssal Pearl feels 4 grams light—re-authenticate with Gemologist S. Vance tonight.”'),
        C('m6',48,68,'📹','Corridor Mirror','Fogged Lens Wipe','Someone sprayed cold mist across camera 3 to blur the silhouette carrying a long velvet box.'),
        C('m7',36,48,'🥂','Gala Bar','Unfinished Champagne','Lipstick smudge belongs to a guest who left at 9:15 PM.',true),
        C('m8',64,44,'🐚','Display Shelf','Cracked Conch Shell','Pre-existing fracture noted in last month’s catalog.',true)
      ],
      suspects: [
        S('selene','Selene Vance','Chief Gemologist','💎','#06b6d4','“The pearl was genuine when I checked it last week, and I never went near the maintenance locker.”','m3','“Anyone could have sprayed a camera or dropped resin dust.”','“Yes, I sold the real pearl and replaced it with a resin fake! When Helena noticed the weight was off, I fired the pressurized dart during the flood alarm!”'),
        S('arthur','Arthur Kane','Museum Director','🧑‍💼','#fbbf24','“I pulled the budget cuts, yes, and I was furious at Helena—but I stayed on the dry terrace signing donors’ checks.”','m5','“That appraisal note actually proves I wanted it tested!”','“I ordered Helena to verify the pearl—I never suspected Selene swapped it!”'),
        S('kai','Kai Morales','Lead Diver','🤿','#34d399','“I inspected the outer glass tunnel at 10:05. My dive weights never left the rack.”','m4','“Check my dive log and rack—everything’s spotless.”','“Every iron weight is accounted for, bone dry!”'),
        S('iris','Iris Sterling','Security Analyst','🕵️‍♀️','#c084fc','“I muted the alarm temporarily because I assumed it was a sensor glitch—costly mistake, I admit.”','m2','“A bad call on the alarm console isn’t murder!”','“Someone triggered that override manually from the balcony right above the pearl!”')
      ]
    },
    {
      id: 'penthouse', title: 'The Clockwork Penthouse', setting: 'Skyline Tower — Floor 88', difficulty: 'EXPERT', color: '#fbbf24', rewardDC: 400, rewardXP: 480, victim: 'Inventor Gideon Cross',
      summary: 'At the exact chime of midnight, Gideon Cross is found locked inside his clockwork study on Floor 88. No elevator moved after 11:48 PM—yet someone silenced the master clock.',
      roomTheme: { bg: 'linear-gradient(135deg,#271b07,#1c1917)', grid: 'rgba(251,191,36,0.13)', accent: '#fbbf24', label: 'FLOOR 88 STUDY MAP' },
      solution: { culprit: 'felix', weapon: 'Weighted Clock Pendulum', motive: 'Stolen Patent Blueprints', keyClue: 'p3' },
      weapons: ['Weighted Clock Pendulum', 'Copper Gear Rod', 'Carbon Monoxide Leak', 'Poisoned Brandy', 'Elevator Cable Snap'],
      motives: ['Stolen Patent Blueprints', 'Unpaid Back Wages', 'Divorce Settlement', 'Rival Takeover', 'Public Humiliation'],
      clues: [
        C('p1',50,24,'🕰️','Grandfather Clock','Missing Brass Weight','One heavy counterweight is gone. Gears were jammed backward by 12 minutes to fake the chime time.'),
        C('p2',20,30,'📐','Drafting Table','Blank Blueprint Tube','The original perpetual-engine drawings are gone—replaced with blank tracing paper.'),
        C('p3',82,30,'🧥','Coat Closet','Bent Pendulum Bar','Tucked inside the lining of Felix’s overcoat, smeared with brass polish and clock oil.'),
        C('p4',24,74,'🥃','Bar Cart','Unopened Brandy Decanter','Factory wax seal intact—never poured or poisoned.'),
        C('p5',78,72,'🛗','Service Lift','Manual Lift Override','Elevator logs froze at 11:48 PM—except the dumbwaiter shaft fits a slim frame.'),
        C('p6',50,66,'📄','Desk Safe','Patent Filing Receipt','Signed exclusively by Gideon Cross—excluding his apprentice Felix from all credit.'),
        C('p7',36,48,'⚙️','Gear Tray','Loose Brass Cog','Dropped from yesterday’s repair job.',true),
        C('p8',64,48,'🪟','Skylight','Rain Streaks Outside','Locked from inside with intact dust along the latch.',true)
      ],
      suspects: [
        S('felix','Felix Mercer','Chief Apprentice','🧑‍🔧','#fbbf24','“I waited downstairs until 11:50 and never entered the study. Check my coat if you want—I only carry notebooks!”','p3','“That doesn’t prove I rode up or touched the clock!”','“He stole my engine design and cut me off the patent! I climbed the dumbwaiter, jammed the clock 12 minutes back, and used the pendulum weight!”'),
        S('eleanor','Eleanor Cross','Ex-Business Wife','👩‍⚖️','#ec4899','“Our settlement closed last Tuesday. Yes, we shouted on the phone at 11:20, but I never stepped foot on Floor 88.”','p4','“I haven’t touched a brandy glass in years.”','“The bottle’s wax seal wasn’t even cracked—look at the safe patent dispute instead!”'),
        S('bram','Bram Holt','Tower Concierge','🧑‍✈️','#38bdf8','“I logged no elevator rides after 11:48 PM—wait, I forgot the kitchen dumbwaiter isn’t connected to my console!”','p5','“I don’t have a grudge against Mr. Cross.”','“Someone slim used the dumbwaiter while my eyes were on the main lift!”'),
        S('lyra','Lyra Cho','Patent Lawyer','👩‍💼','#a855f7','“I filed Gideon’s patent exactly as instructed—even though I knew Felix would be furious.”','p6','“Legal paperwork isn’t a crime scene weapon!”','“Felix stormed out of my office swearing he’d reclaim those blueprints by midnight!”')
      ]
    },
    {
      id: 'moonbase', title: 'Echoes of the Moonbase', setting: 'Helios Lunar Dome 7', difficulty: 'MASTERMIND', color: '#a855f7', rewardDC: 500, rewardXP: 600, victim: 'Commander Soren Hale',
      summary: 'A sudden depressurization alarm seals Lunar Dome 7. Commander Hale is dead inside the Airlock Bay. Zero micrometeorites hit the hull—this was an inside job 238,000 miles from Earth.',
      roomTheme: { bg: 'linear-gradient(135deg,#090d24,#1e1b4b)', grid: 'rgba(129,140,248,0.16)', accent: '#818cf8', label: 'LUNAR DOME 7 SCHEMATIC' },
      solution: { culprit: 'kora', weapon: 'Overridden Airlock Vent', motive: 'Covered-Up Crater Contamination', keyClue: 'l3' },
      weapons: ['Overridden Airlock Vent', 'Laser Core Cutter', 'Tampered Suit Hose', 'Magnetic Tether Whip', 'Sedative Injector'],
      motives: ['Covered-Up Crater Contamination', 'Earth Return Delay', 'Missing Helium-3 Sample', 'Mutiny Over Rations', 'Hidden Distress Signal'],
      clues: [
        C('l1',50,24,'🚀','Outer Airlock','Dual-Key Vent Log','Airlock vented from the Bio-Lab console—no meteorite breach recorded on hull sensors.'),
        C('l2',20,32,'🧫','Sample Freezer','Missing Ice Core #4','Bio-hazard canister #4 was swapped with plain distilled lunar ice.'),
        C('l3',82,32,'💻','Bio-Lab Console','Deleted Override Cache','Recovered command string signed by K. Sato’s biometric thumbprint: “PURGE AIRLOCK — 03:11 UTC.”'),
        C('l4',22,74,'🛠️','Suit Bay','Intact Suit Hoses','All EVA suit lines pass pressure tests with zero punctures or razor marks.'),
        C('l5',78,72,'📡','Comms Dish','Blocked Earth Report','Commander Hale’s unsent message: “Dr. Sato hid toxic crater spores—grounding launch immediately.”'),
        C('l6',50,66,'🌑','Hull Sensor','Zero Impact Trace','Exterior radar stayed completely flat between 02:00 and 04:00 UTC.'),
        C('l7',36,48,'🔋','Battery Rack','Low Backup Cell','Minor voltage dip—standard lunar night drain.',true),
        C('l8',64,48,'📦','Cargo Crate','Unsealed Ration Pack','Freeze-dried peaches opened by the crew earlier.',true)
      ],
      suspects: [
        S('kora','Dr. Kora Sato','Lead Bio-Engineer','👩‍🔬','#a855f7','“I was asleep during the depressurization alarm. Nobody could trigger the airlock from my Bio-Lab console!”','l3','“Space stations fail all the time—you have no proof linking my console!”','“Hale was going to quarantine the base for a year over the contaminated core! I cleared my terminal cache, but forgot the backup log—I triggered the airlock vent!”'),
        S('jax','Jax Reyes','EVA Mechanic','👨‍🚀','#38bdf8','“I checked the suit bay earlier—my tools didn’t slice any hose, and I heard the vent hiss at 03:11.”','l4','“My suit bay checks out 100% clean!”','“Pressure tests prove zero suit tampering—the override came from the Bio-Lab!”'),
        S('elena','Elena Voss','Comms Officer','👩‍✈️','#fbbf24','“I queued Hale’s report to Earth, yes, then the dish jammed right before transmission.”','l5','“I tried to send that warning—not bury it!”','“Hale wanted to expose Dr. Sato’s crater contamination before the cargo rocket launched!”'),
        S('ravi','Ravi Patel','Radar Specialist','🧑‍💻','#34d399','“I stayed glued to the impact radar all shift. Not even a pebble hit Dome 7.”','l6','“My radar printout doesn’t lie.”','“Zero impacts! That depressurization was manually ordered from inside!”')
      ]
    }
  ];

  const SOLVED_KEY = 'drag0n_mystery_solved';
  const $ = id => document.getElementById(id);
  const lsGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || d); } catch { return JSON.parse(d); } };
  let activeCase = null, foundClues = new Set(), questioned = new Set(), exposedSuspects = new Set();
  let mistakesLeft = 2, caseSolved = false, selectedSuspectId = null, showHints = false, lastRoomInspectId = null;

  function awardDCAndXP(dc, xp) {
    try {
      localStorage.setItem('drag0n_dc', String((parseInt(localStorage.getItem('drag0n_dc') || '0', 10)) + dc));
      if (window.addXP) window.addXP(xp);
      if (window.updateProfileWidget) window.updateProfileWidget();
    } catch {}
  }

  function renderCaseSelector() {
    if ($('mm-game-board')) $('mm-game-board').style.display = 'none';
    const grid = $('mm-case-selector');
    if (!grid) return;
    const solved = lsGet(SOLVED_KEY, '[]');
    grid.style.display = 'grid';
    grid.innerHTML = CASES.map(c => {
      const done = solved.includes(c.id);
      return `<div class="glass-card" style="border-color:${c.color}88;display:flex;flex-direction:column;justify-content:space-between;padding:1.6rem;">
        <div><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:.7rem;">
          <span style="background:${c.color}28;color:${c.color};padding:4px 12px;border-radius:9999px;font-size:.72rem;font-weight:800;">${c.difficulty}</span>
          ${done ? '<span style="background:rgba(52,211,153,.22);color:#34d399;padding:4px 10px;border-radius:9999px;font-size:.72rem;font-weight:800;">✅ SOLVED</span>' : `<span style="color:#fbbf24;font-weight:800;font-size:.82rem;">+${c.rewardDC} DC</span>`}
        </div><h3 style="font-size:1.45rem;color:#fff;margin-bottom:.25rem;">${c.title}</h3>
        <div style="font-size:.82rem;color:${c.color};font-weight:700;margin-bottom:.6rem;">${c.setting}</div>
        <p style="font-size:.88rem;color:#cbd5e1;line-height:1.5;">${c.summary}</p></div>
        <button type="button" onclick="window.MurderMystery.startCase('${c.id}')" style="width:100%;margin-top:1rem;padding:.82rem;position:relative;z-index:2;">${done ? '🔎 Replay Case' : '🕵️ Investigate Case'}</button>
      </div>`;
    }).join('');
  }

  function populateAccusationForm() {
    const fill = (id, items) => { if ($(id)) $(id).innerHTML = items.map(o => `<option value="${o.v}">${o.t}</option>`).join(''); };
    fill('mm-accuse-culprit', activeCase.suspects.map(s => ({ v: s.id, t: s.name })));
    fill('mm-accuse-weapon', activeCase.weapons.map(w => ({ v: w, t: w })));
    fill('mm-accuse-motive', activeCase.motives.map(m => ({ v: m, t: m })));
    fill('mm-accuse-clue', activeCase.clues.filter(c => !c.isDecoy).map(c => ({ v: c.id, t: `${c.icon} ${c.title} (${c.object})` })));
  }

  function startCase(caseId) {
    activeCase = CASES.find(c => c.id === caseId);
    if (!activeCase) return;
    foundClues = new Set(); questioned = new Set(); exposedSuspects = new Set();
    mistakesLeft = 2; caseSolved = false; showHints = false; lastRoomInspectId = null;
    selectedSuspectId = activeCase.suspects[0].id;
    $('mm-case-selector').style.display = 'none';
    $('mm-game-board').style.display = 'block';
    $('mm-active-title').textContent = activeCase.title;
    $('mm-active-sub').textContent = `${activeCase.setting} • Victim: ${activeCase.victim} • ${activeCase.difficulty}`;
    $('mm-active-summary').textContent = activeCase.summary;
    if ($('mm-feedback')) { $('mm-feedback').style.display = 'none'; $('mm-feedback').innerHTML = ''; }
    if ($('mm-notebook')) $('mm-notebook').value = localStorage.getItem('drag0n_mm_note_' + activeCase.id) || '';
    populateAccusationForm();
    renderBoard();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderBoard() {
    if (!activeCase) return;
    const real = activeCase.clues.filter(c => !c.isDecoy);
    $('mm-stat-clues').textContent = `${real.filter(c => foundClues.has(c.id)).length}/${real.length}`;
    $('mm-stat-suspects').textContent = `${questioned.size}/${activeCase.suspects.length}`;
    $('mm-stat-tries').textContent = mistakesLeft > 0 ? '❤️'.repeat(mistakesLeft) : '💀';

    const room = $('mm-interactive-room'), t = activeCase.roomTheme;
    if (room) {
      room.style.background = t.bg; room.style.borderColor = t.accent;
      room.innerHTML = `<div class="mm-room-grid" style="background-image:linear-gradient(${t.grid} 1px,transparent 1px),linear-gradient(90deg,${t.grid} 1px,transparent 1px);"></div>
        <div class="mm-room-banner" style="color:${t.accent};">${t.label} — CLICK OBJECTS TO INSPECT</div>` +
        activeCase.clues.map(c => {
          const found = foundClues.has(c.id), bc = found ? (c.isDecoy ? '#94a3b8' : '#34d399') : (showHints ? '#fbbf24' : 'rgba(255,255,255,0.4)');
          return `<button type="button" class="mm-hotspot ${lastRoomInspectId === c.id ? 'mm-hotspot-active' : ''}" onclick="window.MurderMystery.inspectRoom('${c.id}')" style="left:${c.x}%;top:${c.y}%;border-color:${bc};" title="Inspect ${c.object}">
            <span class="mm-hotspot-icon">${c.icon}</span><span class="mm-hotspot-label">${found ? (c.isDecoy ? 'Decoy' : 'Clue ✓') : c.object}</span></button>`;
        }).join('');
    }

    const insp = $('mm-room-inspector');
    if (insp) {
      const c = activeCase.clues.find(x => x.id === lastRoomInspectId);
      insp.innerHTML = c
        ? `<div style="display:flex;align-items:center;gap:10px;margin-bottom:4px;"><span style="font-size:1.45rem;">${c.icon}</span><strong style="color:${c.isDecoy ? '#cbd5e1' : '#34d399'};">${c.object}: ${c.title}</strong>
           <span style="font-size:.68rem;font-weight:800;padding:2px 8px;border-radius:999px;background:${c.isDecoy ? 'rgba(148,163,184,.2)' : 'rgba(52,211,153,.2)'};color:${c.isDecoy ? '#cbd5e1' : '#34d399'};">${c.isDecoy ? 'NO LEAD' : 'EVIDENCE LOGGED'}</span></div>
           <div style="color:#e2e8f0;font-size:.9rem;line-height:1.45;">${c.detail}</div>`
        : '<span style="color:#94a3b8;">Click any object inside the interactive crime scene above to inspect it. Beware—some items are red herrings!</span>';
    }

    const bag = $('mm-clues-grid');
    if (bag) bag.innerHTML = foundClues.size === 0
      ? '<div style="color:#94a3b8;font-size:.88rem;grid-column:1/-1;">No evidence collected yet—click objects inside the interactive room above!</div>'
      : activeCase.clues.filter(c => foundClues.has(c.id)).map(c => `<div style="border-radius:14px;padding:.8rem;background:${c.isDecoy ? 'rgba(148,163,184,.08)' : 'rgba(56,189,248,.12)'};border:1px solid ${c.isDecoy ? 'rgba(148,163,184,.28)' : 'rgba(56,189,248,.45)'};"><div style="font-weight:800;font-size:.9rem;color:#fff;margin-bottom:3px;">${c.icon} ${c.title}</div><div style="font-size:.78rem;color:#cbd5e1;line-height:1.4;">${c.detail}</div></div>`).join('');

    const susList = $('mm-suspects-list');
    if (susList) susList.innerHTML = activeCase.suspects.map(s => {
      const act = s.id === selectedSuspectId, brk = exposedSuspects.has(s.id), q = questioned.has(s.id);
      return `<button type="button" onclick="window.MurderMystery.selectSuspect('${s.id}')" style="width:100%;justify-content:flex-start;text-align:left;padding:.72rem 1rem;border-radius:14px;background:${act ? s.color + '28' : 'rgba(11,14,23,.72)'};border:1.5px solid ${act ? s.color : 'rgba(255,255,255,.14)'};color:#fff;box-shadow:none;animation:none;position:relative;z-index:2;">
        <span style="font-size:1.5rem;">${s.icon}</span><div style="flex:1;"><div style="font-weight:800;font-size:.94rem;">${s.name}</div><div style="font-size:.74rem;color:#cbd5e1;">${s.role}</div></div>
        <span style="font-size:.68rem;font-weight:800;color:${brk ? '#f87171' : (q ? '#34d399' : '#94a3b8')};">${brk ? 'BROKEN!' : (q ? 'QUESTIONED' : 'ASK')}</span></button>`;
    }).join('');

    const panel = $('mm-interrogation-panel'), sus = activeCase.suspects.find(x => x.id === selectedSuspectId);
    if (panel && sus) {
      const opts = activeCase.clues.filter(c => foundClues.has(c.id)).map(c => `<option value="${c.id}">${c.icon} ${c.title}</option>`).join('');
      panel.innerHTML = `<div style="display:flex;align-items:center;gap:.8rem;margin-bottom:.7rem;"><span style="font-size:2rem;">${sus.icon}</span><div><div style="font-weight:800;font-size:1.1rem;color:${sus.color};">${sus.name}</div><div style="font-size:.8rem;color:#94a3b8;">${sus.role}</div></div></div>
        <div style="background:rgba(0,0,0,.45);border-left:3px solid ${sus.color};padding:.85rem 1rem;border-radius:10px;font-size:.9rem;color:#e2e8f0;line-height:1.5;margin-bottom:.85rem;">${sus.alibi}</div>
        ${exposedSuspects.has(sus.id)
          ? `<div style="background:rgba(239,68,68,.18);border:1px solid #ef4444;padding:.85rem 1rem;border-radius:10px;font-size:.88rem;color:#fecaca;"><strong>🔥 Contradiction Exposed:</strong><br>${sus.confession}</div>`
          : (opts ? `<div style="display:flex;gap:.5rem;flex-wrap:wrap;align-items:center;"><select id="mm-confront-select" style="flex:1;min-width:150px;margin:0;padding:.6rem .8rem;font-size:.85rem;">${opts}</select>
              <button type="button" onclick="window.MurderMystery.confrontSuspect('${sus.id}')" style="padding:.62rem 1rem;font-size:.84rem;background:linear-gradient(135deg,#ec4899,#fbbf24);color:#0b0e17;position:relative;z-index:2;">⚡ Present Clue</button></div>
              <div id="mm-confront-msg" style="margin-top:.5rem;font-size:.82rem;color:#fbbf24;min-height:18px;"></div>`
            : '<div style="font-size:.8rem;color:#94a3b8;">Inspect objects in the room above to collect evidence!</div>')}`;
    }
    if ($('mm-submit-btn')) $('mm-submit-btn').disabled = caseSolved || mistakesLeft <= 0;
  }

  function confrontSuspect(id) {
    const sus = activeCase && activeCase.suspects.find(x => x.id === id), sel = $('mm-confront-select'), msg = $('mm-confront-msg');
    if (!sus || !sel) return;
    if (sel.value === sus.breakClue) { exposedSuspects.add(id); renderBoard(); }
    else if (msg) { msg.style.color = '#f87171'; msg.textContent = sus.bluffResponse; }
  }

  function submitAccusation() {
    if (!activeCase || caseSolved || mistakesLeft <= 0) return;
    const fb = $('mm-feedback'), sol = activeCase.solution;
    if (!fb) return;
    const matches =
      ($('mm-accuse-culprit').value === sol.culprit ? 1 : 0) +
      ($('mm-accuse-weapon').value === sol.weapon ? 1 : 0) +
      ($('mm-accuse-motive').value === sol.motive ? 1 : 0) +
      ($('mm-accuse-clue').value === sol.keyClue ? 1 : 0);
    const killer = activeCase.suspects.find(s => s.id === sol.culprit);
    fb.style.display = 'block';
    if (matches === 4) {
      caseSolved = true;
      const solved = lsGet(SOLVED_KEY, '[]');
      if (!solved.includes(activeCase.id)) { solved.push(activeCase.id); localStorage.setItem(SOLVED_KEY, JSON.stringify(solved)); }
      awardDCAndXP(activeCase.rewardDC, activeCase.rewardXP);
      fb.style.cssText = 'display:block;border-radius:18px;padding:1.5rem;text-align:center;background:rgba(52,211,153,.18);border:2px solid #34d399;';
      fb.innerHTML = `<h3 style="color:#34d399;margin:0 0 .4rem;">🏆 CASE CLOSED! MASTERFUL DEDUCTION!</h3><p style="color:#e2e8f0;margin:0 0 .5rem;">You exposed <strong>${killer ? killer.name : sol.culprit}</strong> using the <strong>${sol.weapon}</strong> for <strong>${sol.motive}</strong>!</p><p style="color:#fde047;font-weight:800;margin:0;">Reward Claimed: +${activeCase.rewardDC} Dragon Coins & +${activeCase.rewardXP} XP!</p>`;
    } else if (--mistakesLeft <= 0) {
      fb.style.cssText = 'display:block;border-radius:18px;padding:1.5rem;text-align:center;background:rgba(239,68,68,.18);border:2px solid #ef4444;';
      fb.innerHTML = `<h3 style="color:#f87171;margin:0 0 .4rem;">❌ Out of Tries — The Killer Escaped!</h3><p style="color:#e2e8f0;margin:0 0 .7rem;">Truth revealed: <strong>${killer ? killer.name : sol.culprit}</strong> • <strong>${sol.weapon}</strong> • <strong>${sol.motive}</strong>.</p><button type="button" onclick="window.MurderMystery.startCase('${activeCase.id}')" style="position:relative;z-index:2;">🔄 Retry Case</button>`;
    } else {
      fb.style.cssText = 'display:block;border-radius:18px;padding:1.5rem;text-align:center;background:rgba(251,191,36,.16);border:2px solid #fbbf24;';
      fb.innerHTML = `<strong style="color:#fde047;">⚠️ Incorrect Accusation — ${matches}/4 elements match!</strong><div style="color:#e2e8f0;font-size:.88rem;margin-top:4px;">Check culprit, weapon, motive, and decisive clue. (${mistakesLeft} try remaining!)</div>`;
    }
    renderBoard();
    if (fb.scrollIntoView) fb.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  window.MurderMystery = {
    CASES, renderCaseSelector, startCase,
    toggleRoomHints: () => { showHints = !showHints; renderBoard(); },
    inspectRoom: id => { lastRoomInspectId = id; foundClues.add(id); renderBoard(); },
    selectSuspect: id => { selectedSuspectId = id; questioned.add(id); renderBoard(); },
    confrontSuspect,
    saveNotes: () => { if (activeCase && $('mm-notebook')) localStorage.setItem('drag0n_mm_note_' + activeCase.id, $('mm-notebook').value); },
    submitAccusation
  };

  const init = () => {
    renderCaseSelector();
    const btn = $('mm-submit-btn');
    if (btn && !btn.dataset.mmBound) { btn.dataset.mmBound = '1'; btn.addEventListener('click', e => { e.preventDefault(); submitAccusation(); }); }
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
