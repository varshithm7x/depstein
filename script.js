gsap.registerPlugin(ScrollTrigger);

// ── Measurements ──
const vw = () => window.innerWidth;
const vh = () => window.innerHeight;

// ── Card layout ──
const navH = 80;
const cardRowGap = 16;
const cardStartH = 80;
const cardStartTop = () => vh() - 16 - cardStartH;
const cardStartW = () => (vw() - 32 - cardRowGap * 2) / 3;

const cardEndW = () => vw() * 0.38;
const cardEndH = 150;
const cardEndGap = 16;
const cardEndLeft = () => vw() * 0.5 + 20;
const cardEndTop0 = navH + 40;
const cardEndTop1 = () => cardEndTop0 + cardEndH + cardEndGap;
const cardEndTop2 = () => cardEndTop0 + (cardEndH + cardEndGap) * 2;

// ── Set initial card positions (absolute, as a row at the bottom) ──
gsap.set(".card:nth-child(1)", {
    top: () => cardStartTop(),
    left: 16,
    width: () => cardStartW(),
    height: cardStartH,
});
gsap.set(".card:nth-child(2)", {
    top: () => cardStartTop(),
    left: () => 16 + cardStartW() + cardRowGap,
    width: () => cardStartW(),
    height: cardStartH,
});
gsap.set(".card:nth-child(3)", {
    top: () => cardStartTop(),
    left: () => 16 + (cardStartW() + cardRowGap) * 2,
    width: () => cardStartW(),
    height: cardStartH,
});

// ── Main timeline ──
const tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".scroll-driver",
        start: "top top",
        end: "45% top",
        scrub: 0.5,
    }
});

/* 1. Collapse hero-box: only shrink height from bottom up, keep width/left */
tl.to(".hero-box", {
    top: 0,
    height: navH,
    borderRadius: "12px 12px 0 0",
    duration: 1,
    ease: "none"
}, 0);

/* 2. Fade dome */
tl.to(".dome", {
    opacity: 0,
    scaleY: 0,
    transformOrigin: "bottom center",
    duration: 0.3,
    ease: "none"
}, 0);

/* 3. Navbar shrink */
tl.to(".navbar", { padding: "16px 32px", duration: 1, ease: "none" }, 0);
tl.to(".logo", { fontSize: "2.2rem", duration: 1, ease: "none" }, 0);
tl.to(".nav-links a", { fontSize: "1.1rem", duration: 1, ease: "none" }, 0);

/* 4. Text → top-left, bigger */
tl.to(".text-block", {
    top: navH + 40,
    left: 40,
    xPercent: 0,
    textAlign: "left",
    duration: 1,
    ease: "none"
}, 0);

tl.to(".heading", {
    fontSize: "5.5rem",
    lineHeight: 1.0,
    whiteSpace: "normal",
    maxWidth: () => vw() * 0.42 + "px",
    duration: 1,
    ease: "none"
}, 0);

tl.to(".tagline", { opacity: 0.5, duration: 0.6, ease: "none" }, 0.3);

/* 5. Each card → stacked vertically on top-right */
tl.to(".card:nth-child(1)", {
    top: cardEndTop0,
    left: () => cardEndLeft(),
    width: () => cardEndW(),
    height: cardEndH,
    duration: 1,
    ease: "none"
}, 0);

tl.to(".card:nth-child(2)", {
    top: () => cardEndTop1(),
    left: () => cardEndLeft(),
    width: () => cardEndW(),
    height: cardEndH,
    duration: 1,
    ease: "none"
}, 0);

tl.to(".card:nth-child(3)", {
    top: () => cardEndTop2(),
    left: () => cardEndLeft(),
    width: () => cardEndW(),
    height: cardEndH,
    duration: 1,
    ease: "none"
}, 0);
