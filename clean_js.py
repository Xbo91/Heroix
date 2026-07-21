import re

with open('script.js', 'r') as f:
    content = f.read()

# Remove everything from BOOTSTRAP to PORTFOLIO VIDEO MUTE TOGGLE
new_content = re.sub(r'// ══════════════════════════════════════════════════════\n//  BOOTSTRAP — Fetch Instagram.*?(?=(// ══════════════════════════════════════════════════════\n//  PORTFOLIO VIDEO MUTE TOGGLE))', '', content, flags=re.DOTALL)

# Remove the InfiniteCanvas object definition
new_content = re.sub(r'const InfiniteCanvas = \{.*?\n\};\n\n', '', new_content, flags=re.DOTALL)

with open('script.js', 'w') as f:
    f.write(new_content)
print("Cleaned JS.")
