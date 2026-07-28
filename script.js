// ──────────────────────────────────────────────────────
// HEROIX — Main Script
// ──────────────────────────────────────────────────────

// ── Sticky Nav & Mobile Menu ──
const nav = document.getElementById('nav');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
}

// ── Scroll-triggered reveals ──
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach(el => io.observe(el));

// ── Hero wordmark mouse-track parallax ──
const wordmark = document.querySelector('.hero-wordmark');
document.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - .5) * 6;
  const y = (e.clientY / window.innerHeight - .5) * 3;
  wordmark.style.transform = `translate(${x}px, ${y}px)`;
}, { passive: true });


// ══════════════════════════════════════════════════════
//  LOCAL PORTFOLIO MEDIA
// ══════════════════════════════════════════════════════
//  Instead of connecting to Meta APIs, we just loop high-quality 
//  video files from your project folder.
//
//  HOW TO ADD VIDEOS:
//  1. Create an "assets" folder in your project.
//  2. Drop your .mp4 videos inside.
//  3. Add them to this list below!

const LOCAL_MEDIA = [
  {
    id: '1',
    caption: 'Brand Identity Reveal 🚀',
    media_type: 'VIDEO',
    media_url: 'assets/video_1.mp4',
    thumbnail_url: 'assets/thumb_1.jpg',
    permalink: 'https://instagram.com/heroix_3d'
  },
  {
    id: '2',
    caption: '3D Product Visualization',
    media_type: 'VIDEO',
    media_url: 'assets/video_2.mp4',
    thumbnail_url: 'assets/thumb_2.jpg',
    permalink: 'https://instagram.com/heroix_3d'
  },
  {
    id: '3',
    caption: 'Cinematic Animation',
    media_type: 'VIDEO',
    media_url: 'assets/video_3.mp4',
    thumbnail_url: 'assets/thumb_3.jpg',
    permalink: 'https://instagram.com/heroix_3d'
  },
  {
    id: '4',
    caption: 'Motion Graphics Showreel',
    media_type: 'VIDEO',
    media_url: 'assets/video_4.mp4',
    thumbnail_url: 'assets/thumb_4.jpg',
    permalink: 'https://instagram.com/heroix_3d'
  },
  {
    id: '5',
    caption: 'Architectural Walkthrough',
    media_type: 'VIDEO',
    media_url: 'assets/video_5.mp4',
    thumbnail_url: 'assets/thumb_5.jpg',
    permalink: 'https://instagram.com/heroix_3d'
  },
  {
    id: '6',
    caption: 'Character Design',
    media_type: 'VIDEO',
    media_url: 'assets/video_6.mp4',
    thumbnail_url: 'assets/thumb_6.jpg',
    permalink: 'https://instagram.com/heroix_3d'
  }
];


// ══════════════════════════════════════════════════════
//  FEED FETCHER
// ══════════════════════════════════════════════════════

const InstagramFeed = {

  /** Fetch local media */
  async fetchMedia() {
    console.info(`[HEROIX] ✅ Loaded ${LOCAL_MEDIA.length} local portfolio videos`);
    return LOCAL_MEDIA;
  },

  /** Create a tile DOM element from an Instagram post */
  createTile(post) {
    const tile = document.createElement('div');
    tile.className = 'ic-tile';
    tile.dataset.permalink = post.permalink || '#';
    tile.dataset.mediaType = post.media_type;

    // Thumbnail image
    const thumb = document.createElement('img');
    thumb.className = 'ic-tile-thumb';
    thumb.loading = 'lazy';
    thumb.alt = (post.caption || 'Instagram post').substring(0, 100);

    if (post.media_type === 'VIDEO') {
      thumb.src = post.thumbnail_url || '';
    } else {
      thumb.src = post.media_url || '';
    }
    tile.appendChild(thumb);

    // Video element (only for video posts)
    if (post.media_type === 'VIDEO' && post.media_url) {
      const video = document.createElement('video');
      video.className = 'ic-tile-video';
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = 'none';
      video.src = post.media_url;
      tile.appendChild(video);
    }

    // Overlay with play button
    const overlay = document.createElement('div');
    overlay.className = 'ic-tile-overlay';

    if (post.media_type === 'VIDEO') {
      const playBtn = document.createElement('div');
      playBtn.className = 'ic-tile-play';
      overlay.appendChild(playBtn);
    }

    tile.appendChild(overlay);

    // Info bar (tag + caption)
    const info = document.createElement('div');
    info.className = 'ic-tile-info';

    const tag = document.createElement('div');
    tag.className = 'ic-tile-tag';
    tag.textContent = post.media_type === 'VIDEO' ? 'Video' : 'Photo';
    info.appendChild(tag);

    if (post.caption) {
      const caption = document.createElement('div');
      caption.className = 'ic-tile-caption';
      caption.textContent = post.caption;
      info.appendChild(caption);
    }

    tile.appendChild(info);

    // ── Video hover-to-play ──
    if (post.media_type === 'VIDEO') {
      tile.addEventListener('mouseenter', () => {
        if (InfiniteCanvas.drag.active) return;
        const vid = tile.querySelector('.ic-tile-video');
        if (vid) {
          vid.play().catch(() => {});
          tile.classList.add('is-playing');
        }
      });
      tile.addEventListener('mouseleave', () => {
        const vid = tile.querySelector('.ic-tile-video');
        if (vid) {
          vid.pause();
          vid.currentTime = 0;
          tile.classList.remove('is-playing');
        }
      });
    }

    // ── Click → open on Instagram ──
    tile.addEventListener('click', (e) => {
      if (InfiniteCanvas.drag.hasMoved) return; // don't open after dragging
      window.open(post.permalink, '_blank', 'noopener');
    });

    return tile;
  }
};


// ══════════════════════════════════════════════════════
//  PLACEHOLDER TILES (when Instagram is not connected)
// ══════════════════════════════════════════════════════

const PlaceholderTiles = {
  data: [
    { bg: 'linear-gradient(140deg, #280007 0%, #0a0a0a 55%, #1e0004 100%)', label: '3D Render' },
    { bg: 'linear-gradient(220deg, #0d0d0d 0%, #200005 100%)',             label: 'Brand Identity' },
    { bg: 'linear-gradient(160deg, #1c0004 0%, #090909 100%)',             label: 'Motion Graphics' },
    { bg: 'linear-gradient(130deg, #0a0a0a 0%, #250006 60%, #0a0a0a 100%)', label: 'Photography' },
    { bg: 'linear-gradient(180deg, #1a0004 0%, #0c0c0c 100%)',             label: 'Product Viz' },
    { bg: 'linear-gradient(200deg, #0e0e0e 0%, #1f0005 80%)',              label: 'Video Edit' },
    { bg: 'linear-gradient(150deg, #220006 0%, #0b0b0b 60%)',              label: 'Commercial' },
    { bg: 'linear-gradient(170deg, #0a0a0a 0%, #1d0005 100%)',             label: 'Reel' },
    { bg: 'linear-gradient(135deg, #190004 0%, #0d0d0d 50%, #1a0004 100%)', label: 'Campaign' },
  ],

  create() {
    return this.data.map(item => {
      const tile = document.createElement('div');
      tile.className = 'ic-tile';
      tile.style.background = item.bg;

      // Faux thumbnail (gradient fill)
      const thumb = document.createElement('div');
      thumb.className = 'ic-tile-thumb';
      thumb.style.background = item.bg;
      tile.appendChild(thumb);

      // Overlay
      const overlay = document.createElement('div');
      overlay.className = 'ic-tile-overlay';
      tile.appendChild(overlay);

      // Info
      const info = document.createElement('div');
      info.className = 'ic-tile-info';
      const tag = document.createElement('div');
      tag.className = 'ic-tile-tag';
      tag.textContent = item.label;
      info.appendChild(tag);
      const caption = document.createElement('div');
      caption.className = 'ic-tile-caption';
      caption.textContent = '@heroix_3d · Coming soon';
      info.appendChild(caption);
      tile.appendChild(info);

      return tile;
    });
  }
};


// ══════════════════════════════════════════════════════
//  INFINITE CANVAS ENGINE
//  Inspired by Framer InfiniteCanvas — rebuilt in
//  vanilla JS with no dependencies.
// ══════════════════════════════════════════════════════


// ══════════════════════════════════════════════════════
//  PORTFOLIO VIDEO MUTE TOGGLE
// ══════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  const svgMuted = '<svg viewBox="0 0 24 24"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>';
  const svgUnmuted = '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';

  document.querySelectorAll('.work-tile video').forEach(video => {
    const tile = video.closest('.work-tile');
    const btn = document.createElement('button');
    btn.className = 'mute-btn';
    btn.innerHTML = video.muted ? svgMuted : svgUnmuted;
    btn.ariaLabel = 'Toggle Mute';
    
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      video.muted = !video.muted;
      btn.innerHTML = video.muted ? svgMuted : svgUnmuted;
    });

    tile.appendChild(btn);
  });
});

// ══════════════════════════════════════════════════════
//  PARTICLE SYSTEM
// ══════════════════════════════════════════════════════
class ParticleSystem {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.numParticles = 150; // Increased count
    
    this.resize = this.resize.bind(this);
    this.animate = this.animate.bind(this);
    
    window.addEventListener('resize', this.resize);
    this.resize();
    this.init();
    this.animate();
  }
  
  resize() {
    this.canvas.width = this.canvas.offsetWidth || window.innerWidth;
    this.canvas.height = this.canvas.offsetHeight || window.innerHeight;
  }
  
  init() {
    this.particles = [];
    for (let i = 0; i < this.numParticles; i++) {
      this.particles.push(this.createParticle());
    }
  }
  
  createParticle() {
    return {
      x: Math.random() * this.canvas.width,
      y: Math.random() * this.canvas.height,
      size: Math.random() * 3 + 1.5, // Much larger for visibility
      speedX: (Math.random() - 0.5) * 0.8, // Faster drift
      speedY: (Math.random() - 0.5) * 0.8 - 0.4, // Faster upward drift
      opacity: Math.random() * 0.6 + 0.3, // Brighter
      // Mix of faint white/grey and red sparks for cinematic ash
      color: Math.random() > 0.85 ? 'rgba(217, 15, 30, ' : 'rgba(255, 255, 255, '
    };
  }
  
  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    for (let p of this.particles) {
      p.x += p.speedX;
      p.y += p.speedY;
      
      // Gentle floating wrap-around
      if (p.x < 0) p.x = this.canvas.width;
      if (p.x > this.canvas.width) p.x = 0;
      if (p.y < 0) p.y = this.canvas.height;
      if (p.y > this.canvas.height) p.y = 0;
      
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color + p.opacity + ')';
      this.ctx.fill();
    }
    
    requestAnimationFrame(this.animate);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new ParticleSystem('hero-particles');
});
