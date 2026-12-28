# -*- coding: utf-8 -*-

with open('aether-siege.html', 'r') as f:
    html = f.read()

# Replace the header section in Deck Builder UI to display the Dragon Coin balance and instructions
old_badge_section = """        <div style="background: rgba(11, 14, 23, 0.85); padding: 0.6rem 1.4rem; border-radius: 16px; border: 1px solid rgba(255,255,255,0.1);">
          <span style="font-size: 0.8rem; color: var(--text-muted); display: block; font-weight: bold;">SELECTED CARDS</span>
          <span style="font-size: 1.5rem; font-weight: 800; color: #fbbf24;"><span id="deck-count">0</span> / 5</span>
        </div>"""

new_badge_section = """        <div style="display: flex; gap: 0.8rem; align-items: center;">
          <div style="background: rgba(11, 14, 23, 0.85); padding: 0.6rem 1.2rem; border-radius: 16px; border: 1px solid rgba(234,179,8,0.25);">
            <span style="font-size: 0.72rem; color: var(--text-muted); display: block; font-weight: bold;">YOUR BALANCE</span>
            <span id="deck-dc-balance" style="font-size: 1.2rem; font-weight: 800; color: #eab308;">0 DC</span>
          </div>
          <div style="background: rgba(11, 14, 23, 0.85); padding: 0.6rem 1.2rem; border-radius: 16px; border: 1px solid rgba(56,189,248,0.25);">
            <span style="font-size: 0.72rem; color: var(--text-muted); display: block; font-weight: bold;">DECK SLOTS</span>
            <span style="font-size: 1.2rem; font-weight: 800; color: #38bdf8;"><span id="deck-count">0</span> / 5</span>
          </div>
        </div>"""

html = html.replace(old_badge_section, new_badge_section)

# Update sub-header text
html = html.replace(
    'Select exactly <strong>5 Guardian archetypes</strong> from the 18 available masters below.',
    'You get a <strong>random set of 5 starters</strong> for free! Unlock more legendary Guardians below with <strong>Dragon Coins (DC)</strong> and draft your 5-card battle deck.'
)

with open('aether-siege.html', 'w') as f:
    f.write(html)

print("Updated aether-siege.html with live DC balance and starter unlock details!")
