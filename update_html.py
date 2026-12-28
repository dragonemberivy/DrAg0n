import re

with open('aether-siege.html', 'r') as f:
    content = f.read()

# We want to find the <main class="container"> and replace its contents or insert the deck builder
# Actually, let's just write a clean script to replace it.
