import re

with open('heroix-landing_1.html', 'r') as f:
    content = f.read()

# 1. Remove Instagram section
content = re.sub(r'<!-- ── INSTAGRAM FEED — INFINITE CANVAS ── -->.*?</section>', '', content, flags=re.DOTALL)

# 2. Extract work-mosaic
mosaic_match = re.search(r'(<div class="work-mosaic">.*?)<!-- ── CTA BANNER ── -->', content, flags=re.DOTALL)
if mosaic_match:
    full_block = mosaic_match.group(1)
    # The full_block includes the closing </section> of the work section. We need to be precise.
    
    # Let's use a more precise regex.
    mosaic_inner = re.search(r'(<div class="work-mosaic">.*?</div>\n    </div>\n    </div>\n  </div>)', content, flags=re.DOTALL)
    # Actually, it's easier to find the start and end of work-mosaic by counting divs, or since it ends right before CTA banner section:
    
    # A safer way is to just find `<div class="work-mosaic">` and then find its matching closing tag.
