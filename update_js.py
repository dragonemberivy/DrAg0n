import re

with open('assets/js/aether-siege.js', 'r') as f:
    js = f.read()

# 1. Add playerDeck to state variables
js = js.replace('let aether = 400;', 'let aether = 400;\n  let playerDeck = [];')

# 2. Add deck building UI logic and startAetherSiege inside the IIFE scope, before initAetherSiegeUI
deck_logic = """
  // DECK BUILDING LOGIC
  function renderDeckBuilder() {
    const gridEl = document.getElementById('deck-selection-grid');
    const previewEl = document.getElementById('selected-deck-preview');
    const countEl = document.getElementById('deck-count');
    const startBtn = document.getElementById('start-battle-btn');
    
    if (!gridEl) return;
    
    gridEl.innerHTML = '';
    previewEl.innerHTML = '';
    countEl.innerText = playerDeck.length;
    
    // Render available options
    TYPE_KEYS.forEach(key => {
      const def = UNIT_ARCHETYPES[key];
      const isSelected = playerDeck.includes(key);
      
      const card = document.createElement('div');
      card.style.padding = '1rem';
      card.style.borderRadius = '12px';
      card.style.cursor = 'pointer';
      card.style.border = `2px solid ${isSelected ? def.color : 'rgba(255,255,255,0.1)'}`;
      card.style.background = isSelected ? `${def.color}22` : 'rgba(11, 14, 23, 0.8)';
      card.style.transition = 'all 0.2s ease';
      card.innerHTML = `
        <div style="font-size: 2rem; margin-bottom: 0.5rem;">${def.icon}</div>
        <div style="font-weight: bold; font-size: 0.9rem; margin-bottom: 0.3rem; color: ${def.color};">${def.name}</div>
        <div style="font-size: 0.75rem; color: var(--text-muted);">${def.type.toUpperCase()}</div>
      `;
      
      card.onclick = () => {
        if (isSelected) {
          playerDeck = playerDeck.filter(k => k !== key);
        } else if (playerDeck.length < 5) {
          playerDeck.push(key);
        }
        renderDeckBuilder();
      };
      
      gridEl.appendChild(card);
    });
    
    // Render preview pills
    playerDeck.forEach(key => {
      const def = UNIT_ARCHETYPES[key];
      const pill = document.createElement('div');
      pill.style.padding = '4px 12px';
      pill.style.borderRadius = '20px';
      pill.style.background = def.color;
      pill.style.color = '#fff';
      pill.style.fontSize = '0.85rem';
      pill.style.fontWeight = 'bold';
      pill.innerHTML = `${def.icon} ${def.name}`;
      previewEl.appendChild(pill);
    });
    
    // Update button state
    if (playerDeck.length === 5) {
      startBtn.disabled = false;
      startBtn.style.opacity = '1';
      startBtn.style.cursor = 'pointer';
      startBtn.style.boxShadow = '0 0 20px rgba(56, 189, 248, 0.5)';
    } else {
      startBtn.disabled = true;
      startBtn.style.opacity = '0.5';
      startBtn.style.cursor = 'not-allowed';
      startBtn.style.boxShadow = 'none';
    }
  }

  window.startAetherSiege = function() {
    if (playerDeck.length !== 5) return;
    
    // Hide deck builder, show battle UI
    document.getElementById('deck-builder-ui').style.display = 'none';
    document.getElementById('battle-ui').style.display = 'flex';
    document.getElementById('battle-ui').style.gridTemplateColumns = 'repeat(auto-fit, minmax(330px, 1fr))';
    
    // Populate Dynamic Power Levels
    const powerLevelContainer = document.getElementById('dynamic-power-levels');
    powerLevelContainer.innerHTML = '';
    
    playerDeck.forEach(key => {
      const def = UNIT_ARCHETYPES[key];
      const row = document.createElement('div');
      row.style.display = 'flex';
      row.style.justifyContent = 'space-between';
      row.style.alignItems = 'center';
      row.style.background = 'rgba(0,0,0,0.35)';
      row.style.padding = '8px 12px';
      row.style.borderRadius = '10px';
      
      row.innerHTML = `
        <span>${def.icon} ${def.name}</span>
        <button id="as-up-${key.toLowerCase()}" onclick="window.upgradeAetherPower('${key}')" style="padding: 4px 12px; font-size: 0.8rem; font-weight: 800; background: ${def.color}; color: #fff; border: none; border-radius: 8px; cursor: pointer;">Lvl 1</button>
      `;
      powerLevelContainer.appendChild(row);
    });
    
    initGame();
  };
"""

js = js.replace('window.initAetherSiegeUI = function() {', deck_logic + '\n  window.initAetherSiegeUI = function() {')

# 3. Change initGame to not be called on DOM load automatically if deck isn't built
js = js.replace('''window.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('as-canvas')) {
      initGame();
    }
  });''', '''window.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('deck-builder-ui')) {
      renderDeckBuilder();
    }
  });''')

# 4. Modify summonAetherUnit to use playerDeck
summon_repl = """    // Randomize archetype from DECK
    const randKey = playerDeck[Math.floor(Math.random() * playerDeck.length)];"""
js = re.sub(r'// Randomize archetype\s+const randKey = TYPE_KEYS\[Math.floor\(Math.random\(\) \* TYPE_KEYS.length\)\];', summon_repl, js)

# 5. Modify merge logic to use playerDeck
merge_repl = """          // New archetype from DECK
          const newKey = playerDeck[Math.floor(Math.random() * playerDeck.length)];"""
js = re.sub(r'// New archetype\s+const newKey = TYPE_KEYS\[Math.floor\(Math.random\(\) \* TYPE_KEYS.length\)\];', merge_repl, js)


# 6. Fix UpdateUI for power levels to only use playerDeck
ui_repl = """    // Power Level Buttons
    playerDeck.forEach(k => {"""
js = js.replace('''    // Power Level Buttons
    TYPE_KEYS.forEach(k => {''', ui_repl)

with open('assets/js/aether-siege.js', 'w') as f:
    f.write(js)

print("Updated JS")
