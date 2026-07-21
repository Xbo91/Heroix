import re

with open('heroix-landing_1.html', 'r') as f:
    content = f.read()

# 1. Remove the viewport and track wrappers
content = content.replace('<div class="portfolio-viewport">\n    <div class="portfolio-track">\n      <div class="work-mosaic">', '<div class="work-mosaic">')

# 2. Find where the first work-mosaic ends and the second begins
# It looks like:
#     </div>
#       <div class="work-mosaic">
#         <div class="work-tile large">
# Let's just split by `<div class="work-mosaic">`
parts = content.split('<div class="work-mosaic">')
# parts[0] is everything before first mosaic
# parts[1] is the first mosaic
# parts[2] is the duplicated mosaic (with the closing track/viewport divs at the end)

if len(parts) == 3:
    # We want to keep parts[0] and parts[1], but parts[1] is missing its closing tags if they were in parts[2].
    # Wait, both mosaics have their own closing </div> tag.
    # The duplicated mosaic (parts[2]) is followed by:
    #     </div>
    #   </div>
    #   </section>
    
    # We just need to replace the entire second mosaic with empty, but keep the closing </section>
    # The end of parts[1] contains the closing </div> for the first work-mosaic.
    # Let's extract everything after the duplicated mosaic.
    
    # Let's do it cleanly using regex:
    # Find `<div class="work-mosaic">` that is immediately after the first one's closing `</div>`.
    
    # Actually, simpler:
    # Just find the exact text of the second mosaic and delete it, along with the two extra closing `</div>` tags.
    # The second mosaic starts with `<div class="work-mosaic">` and ends before `</section>`
    pass

# Better approach for Python regex:
# We know the duplicate starts with:
#       </div>
#       <div class="work-mosaic">
# Let's find the second work-mosaic and delete it.
match = re.search(r'(<div class="work-mosaic">.*?</div>\s*)\s*<div class="work-mosaic">.*?</div>\s*</div>\s*</div>\s*(</section>)', content, flags=re.DOTALL)
if match:
    new_content = content[:match.start()] + match.group(1) + match.group(2) + content[match.end():]
    with open('heroix-landing_1.html', 'w') as f:
        f.write(new_content)
    print("Successfully reverted HTML.")
else:
    # Let's try a different regex if the formatting changed
    # Just look for two work-mosaics in the track
    match2 = re.search(r'(<div class="portfolio-viewport">\s*<div class="portfolio-track">\s*)(<div class="work-mosaic">.*?</div>)\s*(<div class="work-mosaic">.*?</div>)\s*(</div>\s*</div>)', content, flags=re.DOTALL)
    if match2:
        # Revert the wrapper and the second mosaic
        new_content = content[:match2.start()] + match2.group(2) + content[match2.end():]
        with open('heroix-landing_1.html', 'w') as f:
            f.write(new_content)
        print("Successfully reverted HTML wrapper and duplicate.")
    else:
        print("Regex didn't match. Manual fix needed.")
