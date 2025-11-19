// Scroll animation control
const firstSection = document.getElementById('section1');
const secondSection = document.getElementById('section2');


const initialMargin = 13; // initial top space

window.addEventListener('scroll', () => {
  const firstRect = firstSection.getBoundingClientRect();
  const secondRect = secondSection.getBoundingClientRect();

  // 1️⃣ Scroll normally until the top section meets viewport top
  if (firstRect.top > 0) {
    firstSection.style.position = 'relative';
    firstSection.style.top = initialMargin + 'px';
  } else {
    // 2️⃣ Become sticky and top = 0px
    firstSection.style.position = 'sticky';
    firstSection.style.top = '0px';
    firstSection.style.width = '100%';
  }

  // 3️⃣ Fade first section gradually as second section slides over
  const distance = secondRect.top - parseFloat(firstSection.style.top);
  const fadeHeight = firstSection.offsetHeight;
  let fadeRatio = 0;

  if (distance < fadeHeight && distance > 0) {
    fadeRatio = 1 - distance / fadeHeight;
  } else if (distance <= 0) {
    fadeRatio = 1;
  } else {
    fadeRatio = 0;
  }

  firstSection.style.opacity = `${1 - fadeRatio}`;

  // 4️⃣ Optional: fade-in second section
  if (fadeRatio > 0) {
    secondSection.classList.add('fade-in');
  } else {
    secondSection.classList.remove('fade-in');
  }
});


// Animate gallery images on scroll
const galleryItems = document.querySelectorAll('.gallery-item');

function animateGallery() {
  const windowBottom = window.innerHeight + window.scrollY;

  galleryItems.forEach(item => {
    const itemTop = item.getBoundingClientRect().top + window.scrollY;
    if (windowBottom > itemTop + 100) { // 100px before item comes into view
      item.classList.add('active');
    }
  });
}

window.addEventListener('scroll', animateGallery);
window.addEventListener('load', animateGallery); // animate on page load if visible
