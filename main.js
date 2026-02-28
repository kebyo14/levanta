const steps = document.querySelectorAll('.step');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.boxShadow =
                '0 0 40px rgba(68,197,255,0.25)';
        }
    });
}, { threshold: 0.4 });

steps.forEach(step => observer.observe(step));


const track = document.querySelector('.tiers-wrapper');

let isDown = false;
let startX;
let scrollLeft;

track.addEventListener('mousedown', e => {
    isDown = true;
    startX = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
});

track.addEventListener('mouseleave', () => isDown = false);
track.addEventListener('mouseup', () => isDown = false);

track.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.2;
    track.scrollLeft = scrollLeft - walk;
});
