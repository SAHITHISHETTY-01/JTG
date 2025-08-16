// Carousel logic
window.addEventListener('DOMContentLoaded', function() {
  const track = document.getElementById('carouselTrack');
  const leftBtn = document.getElementById('carouselLeft');
  const rightBtn = document.getElementById('carouselRight');
  const cards = track.querySelectorAll('.carousel-card');
  const visibleCards = 3;
  let currentIndex = 0;

  

    rightBtn.addEventListener('click', () => {
      if (currentIndex < cards.length - visibleCards) {
        currentIndex++;
        updateCarousel();
      }
    });

    leftBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateCarousel();
      }
    });

    // Responsive: update on window resize
    window.addEventListener('resize', updateCarousel);

    // Initial update
    updateCarousel();
  }
);

document.addEventListener('DOMContentLoaded', function() {
  // Modal logic
  const modal = document.getElementById('requestDishModal');
  const openBtn = document.getElementById('requestDishBtn');
  const closeBtn = document.getElementById('closeModalBtn');
  const cancelBtn = document.getElementById('cancelModalBtn');
  const submitBtn = document.getElementById('submitModalBtn');
  const body = document.body;

  function openModal() {
    modal.style.display = 'flex';
    body.classList.add('modal-open');
  }
  function closeModal() {
    modal.style.display = 'none';
    body.classList.remove('modal-open');
  }

  openBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  cancelBtn.addEventListener('click', closeModal);
  submitBtn.addEventListener('click', closeModal);
  window.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  // Video play/pause logic
  const serviceVideoSection = document.querySelector('.service-video');
  const video = serviceVideoSection.querySelector('video');
  const playBtn = serviceVideoSection.querySelector('.play-btn');

  function updatePlayBtn() {
    if (video.paused) {
      playBtn.style.display = 'flex';
    } else {
      playBtn.style.display = 'none';
    }
  }

  // Toggle play/pause on click
  serviceVideoSection.addEventListener('click', function(e) {
    // Prevent toggling if clicking the controls
    if (e.target.tagName.toLowerCase() === 'video' && e.offsetY < 40) return;
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  });

  // Update play button on play/pause
  video.addEventListener('play', updatePlayBtn);
  video.addEventListener('pause', updatePlayBtn);
  // Initial state
  updatePlayBtn();

  // Carousel logic for sliding by one card per click
  const track = document.querySelector('.carousel-track');
  const cards = document.querySelectorAll('.food-card');
  const cardWidth = 277 + 24; // card width + gap
  let index = 0;

  const rightBtn = document.querySelector('.carousel-btn.right');
  const leftBtn = document.querySelector('.carousel-btn.left');

  if (rightBtn && leftBtn && track && cards.length > 0) {
    rightBtn.onclick = () => {
      if ((index + 3) * cardWidth < cards.length * cardWidth) {
        index++;
        track.style.transform = `translateX(-${index * cardWidth}px)`;
      }
    };

    leftBtn.onclick = () => {
      if (index > 0) {
        index--;
        track.style.transform = `translateX(-${index * cardWidth}px)`;
      }
    };
  }
}); 