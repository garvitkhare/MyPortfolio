// Navigation functionality
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', function () {
    document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    this.classList.add('active');
    document.getElementById(this.dataset.tab).classList.add('active');
  });
});

// Floating geometric shapes animation
function createGeometricShape() {
  const shape = document.createElement('div');
  const shapes = ['circle', 'square', 'triangle'];
  const shapeType = shapes[Math.floor(Math.random() * shapes.length)];

  shape.className = `geometric-shape ${shapeType}`;

  if (shapeType !== 'triangle') {
    const size = Math.random() * 30 + 10;
    shape.style.width = size + 'px';
    shape.style.height = size + 'px';
  }

  shape.style.left = Math.random() * 100 + '%';
  shape.style.animationDelay = Math.random() * 20 + 's';
  shape.style.animationDuration = (Math.random() * 15 + 20) + 's';

  const colors = ['rgba(0, 245, 255, 0.1)', 'rgba(255, 0, 255, 0.1)', 'rgba(0, 255, 0, 0.1)'];
  const color = colors[Math.floor(Math.random() * colors.length)];

  if (shapeType === 'triangle') {
    shape.style.borderBottomColor = color;
  } else {
    shape.style.borderColor = color;
  }

  document.getElementById('geometricBg').appendChild(shape);

  setTimeout(() => {
    shape.remove();
  }, 35000);
}

// Create shapes periodically
setInterval(createGeometricShape, 800);

// Smooth scrolling for links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Hover effects on cards
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mouseenter', function () {
    this.style.transform = 'translateY(-10px) scale(1.02)';
  });

  card.addEventListener('mouseleave', function () {
    this.style.transform = 'translateY(-10px) scale(1)';
  });
});

// Initialize with some shapes
for (let i = 0; i < 5; i++) {
  setTimeout(createGeometricShape, i * 200);
}
