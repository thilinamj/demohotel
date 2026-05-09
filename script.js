
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => preloader.classList.add('hide'), 700);
  }
});

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (!navbar) return;
  if (window.scrollY > 40) navbar.classList.add('nav-blur');
  else navbar.classList.remove('nav-blur');
});

const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
  });
}

const reveals = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 80) el.classList.add('active');
  });
};
window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
if (galleryItems.length && lightbox && lightboxImg && lightboxClose) {
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      lightboxImg.src = item.src;
      lightbox.classList.add('active');
    });
  });
  lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('active');
  });
}

const track = document.getElementById('testimonialTrack');
const prevBtn = document.getElementById('prevTestimonial');
const nextBtn = document.getElementById('nextTestimonial');
if (track && prevBtn && nextBtn) {
  const totalSlides = track.children.length;
  let currentSlide = 0;
  const updateSlider = () => {
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
  };
  nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
  });
  prevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
  });
  setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
  }, 5000);
}

const bookingForm = document.getElementById('bookingForm');
const bookingMessage = document.getElementById('bookingMessage');
if (bookingForm && bookingMessage) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(bookingForm);
    const checkIn = formData.get('checkin');
    const checkOut = formData.get('checkout');
    const guests = formData.get('guests');
    const room = formData.get('room');
    if (!checkIn || !checkOut || !guests || !room) {
      bookingMessage.textContent = 'Please fill in all booking details.';
      bookingMessage.className = 'md:col-span-2 mt-1 text-sm text-red-300';
      return;
    }
    if (new Date(checkOut) <= new Date(checkIn)) {
      bookingMessage.textContent = 'Check-out date must be after check-in date.';
      bookingMessage.className = 'md:col-span-2 mt-1 text-sm text-red-300';
      return;
    }
    localStorage.setItem('devlabHotelBooking', JSON.stringify({ checkIn, checkOut, guests, room }));
    bookingMessage.textContent = `Availability request saved for ${room} | ${guests} | ${checkIn} to ${checkOut}`;
    bookingMessage.className = 'md:col-span-2 mt-1 text-sm text-green-300';
  });
}

const contactForm = document.getElementById('contactForm');
const contactMessage = document.getElementById('contactMessage');
if (contactForm && contactMessage) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const room = formData.get('room');
    if (!name || !email || !room) {
      contactMessage.textContent = 'Please complete the required details before submitting.';
      contactMessage.className = 'text-sm text-red-500';
      return;
    }
    localStorage.setItem('devlabHotelContact', JSON.stringify(Object.fromEntries(formData.entries())));
    contactMessage.textContent = 'Your enquiry has been saved successfully. This demo form is now functional for presentation use.';
    contactMessage.className = 'text-sm text-green-600';
    contactForm.reset();
  });
}
