import re

with open('heroix-landing_1.html', 'r') as f:
    content = f.read()

# 1. Remove Instagram section
content = re.sub(r'<!-- ── INSTAGRAM FEED — INFINITE CANVAS ── -->.*?</section>', '', content, flags=re.DOTALL)

# 2. Extract work-mosaic
parts = content.split('<!-- ── CLIENTS ── -->')
first_half = parts[0]

mosaic_parts = first_half.split('<div class="work-mosaic">')
before_mosaic = mosaic_parts[0]
mosaic_content = mosaic_parts[1].rsplit('</section>', 1)[0].strip()

full_mosaic = f'<div class="work-mosaic">\n{mosaic_content}\n'

new_html = f'''{before_mosaic}<div class="portfolio-viewport">
    <div class="portfolio-track">
      {full_mosaic}
      {full_mosaic}
    </div>
  </div>
  </section>

  <!-- ── CLIENTS ── -->{parts[1]}'''

with open('heroix-landing_1.html', 'w') as f:
    f.write(new_html)
print("Successfully modified HTML.")
