import re

with open('styles.css', 'r') as f:
    content = f.read()

content = re.sub(r'/\* The Viewport limits the height and hides overflow \*/.*?@keyframes mosaic-scroll-up \{.*?\}\s*', '', content, flags=re.DOTALL)
content = content.replace('  padding-bottom: 16px; /* Replaces the gap between the two duplicate mosaics */\n', '')

with open('styles.css', 'w') as f:
    f.write(content)
print("Reverted CSS.")
