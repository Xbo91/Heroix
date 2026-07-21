import re

with open('heroix-landing_1.html', 'r') as f:
    content = f.read()

# We want to replace everything from the first <!-- ── ABOUT ── --> to the end of the duplicated About section
# and insert the correct HTML.
# The issue is the original script duplicated STATS BAR and ABOUT.
# Let's find exactly where the first STATS BAR begins.

match = re.search(r'(<!-- ── STATS BAR ── -->.*?)<!-- ── CLIENTS ── -->', content, flags=re.DOTALL)
if match:
    # We will completely rewrite this section
    new_html = """<!-- ── STATS BAR ── -->
  <div class="stats-bar">
    <div class="stats-inner">
      <div class="stat-cell reveal">
        <div class="stat-num">50<sup>+</sup></div>
        <div class="stat-lbl">Projects Delivered</div>
      </div>
      <div class="stat-cell reveal reveal-delay-1">
        <div class="stat-num">30<sup>+</sup></div>
        <div class="stat-lbl">Clients Served</div>
      </div>
      <div class="stat-cell reveal reveal-delay-2">
        <div class="stat-num">4<sup>×</sup></div>
        <div class="stat-lbl">Disciplines Mastered</div>
      </div>
      <div class="stat-cell reveal reveal-delay-3">
        <div class="stat-num">1<sup>st</sup></div>
        <div class="stat-lbl">Impression — Every Time</div>
      </div>
    </div>
  </div>

  <!-- ── ABOUT ── -->
  <section class="sec about" id="about">
    <div class="about-inner">
      <div class="about-left reveal">
        <div class="sec-label">Who We Are</div>
        <div class="sec-head">THE STUDIO<br>BEHIND<br>THE RENDER</div>
      </div>
      <div class="about-right reveal reveal-delay-1">
        <div class="about-rule"></div>
        <p><strong>HEROIX is a creative studio</strong> built at the intersection of technology and visual art. We
          combine 3D animation, brand strategy, and cinematic direction to produce work that earns a second look — and a
          third.</p>
        <p>From photorealistic product visualizations to complete brand identities, we partner with businesses who want
          their visual presence to do serious work in the world. We don't hand off generic — we hand off definitive.</p>
        <p>Every project starts with a single question: <strong>what should this look like at its very best?</strong>
          Then we go build that exact thing.</p>
        <a href="#contact" class="btn-primary" style="text-decoration:none;">Work With Us</a>
      </div>
    </div>
  </section>

  <!-- ── TEAM ── -->
  <section class="sec team" id="team">
    <div class="sec-label">The Crew</div>
    <div class="sec-head reveal">OUR TEAM</div>
    
    <div class="team-grid">
      <div class="team-card reveal">
        <div class="team-img-placeholder">
          <!-- Add image here like: <img src="Assets/your-image.jpg" alt="Founder"> -->
          Drop Image Here
        </div>
        <div class="team-info">
          <div class="team-role">Founder / Animator (And everything else)</div>
          <div class="team-name">Your Name</div>
        </div>
      </div>
      <div class="team-card reveal reveal-delay-1">
        <div class="team-img-placeholder">
          <!-- Add image here like: <img src="Assets/photographer.jpg" alt="Photographer"> -->
          Drop Image Here
        </div>
        <div class="team-info">
          <div class="team-role">Photographer</div>
          <div class="team-name">Team Member</div>
        </div>
      </div>
      <div class="team-card reveal reveal-delay-2">
        <div class="team-img-placeholder">
          <!-- Add image here like: <img src="Assets/editor.jpg" alt="Editor"> -->
          Drop Image Here
        </div>
        <div class="team-info">
          <div class="team-role">Editor</div>
          <div class="team-name">Team Member</div>
        </div>
      </div>
    </div>
  </section>

  """
    new_content = content[:match.start()] + new_html + "<!-- ── CLIENTS ── -->" + content[match.end():]
    with open('heroix-landing_1.html', 'w') as f:
        f.write(new_content)
    print("Replaced stats, about, and added team!")
else:
    print("Could not match.")
