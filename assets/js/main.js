



var swiper = new Swiper(".testimonialsSwiper", {
    slidesPerView: 3,
    spaceBetween: 24,
    centeredSlides: true,
    loop: true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    breakpoints: {
        0: {
            slidesPerView: 1,
            spaceBetween: 24,
            centeredSlides: false,
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 24,
            centeredSlides: true,
        },
        1024: {
            slidesPerView: 3,
            spaceBetween: 24,
        },
    },
});

var swiper = new Swiper(".blogSwiper", {
    slidesPerView: 3,
    spaceBetween: 24,
    centeredSlides: true,
    loop: true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    breakpoints: {
        0: {
            slidesPerView: 1,
            spaceBetween: 24,
            centeredSlides: false,
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 24,
            centeredSlides: true,
        },
        1024: {
            slidesPerView: 3,
            spaceBetween: 24,
        },
    },
});


var swiper = new Swiper(".lateststoriesSwiper", {
    slidesPerView: 3,
    spaceBetween: 24,
    centeredSlides: true,
    loop: true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    breakpoints: {
        0: {
            slidesPerView: 1,
            spaceBetween: 24,
            centeredSlides: false,
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 24,
            centeredSlides: true,
        },
        1024: {
            slidesPerView: 3,
            spaceBetween: 24,
        },
    },
});



  function toggleAccordion(index) {
    const content = document.getElementById(`content-${index}`);
    const icon = document.getElementById(`icon-${index}`);
 
    // SVG for Minus icon
    const minusSVG = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" class="w-4 h-4">
        <path d="M3.75 7.25a.75.75 0 0 0 0 1.5h8.5a.75.75 0 0 0 0-1.5h-8.5Z" />
      </svg>
    `;
 
    // SVG for Plus icon
    const plusSVG = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" class="w-4 h-4">
        <path d="M8.75 3.75a.75.75 0 0 0-1.5 0v3.5h-3.5a.75.75 0 0 0 0 1.5h3.5v3.5a.75.75 0 0 0 1.5 0v-3.5h3.5a.75.75 0 0 0 0-1.5h-3.5v-3.5Z" />
      </svg>
    `;
 
    // Toggle the content's max-height for smooth opening and closing
    if (content.style.maxHeight && content.style.maxHeight !== '0px') {
      content.style.maxHeight = '0';
      icon.innerHTML = plusSVG;
    } else {
      content.style.maxHeight = content.scrollHeight + 'px';
      icon.innerHTML = minusSVG;
    }
  }




// Mobile menu toggle
document.getElementById('mobile-menu-button').addEventListener('click', function() {
    const mobileMenu = document.getElementById('mobile-menu');
    const isExpanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', !isExpanded);
    mobileMenu.classList.toggle('hidden');
});

// Mobile dropdown toggles
document.querySelectorAll('.mobile-dropdown-trigger').forEach(trigger => {
    trigger.addEventListener('click', function() {
        const content = this.nextElementSibling;
        content.classList.toggle('hidden');
    });
});


  document.addEventListener('DOMContentLoaded', function () {
    let tabs = document.querySelectorAll('.tab');
    let contents = document.querySelectorAll('.tab-content');

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function (e) {
            let targetId = tab.id.replace('Tab', 'Content');

            // Hide all content divs
            contents.forEach(function (content) {
                content.classList.add('hidden');
            });

            // Remove active class from all tabs
            tabs.forEach(function (tab) {
                tab.classList.remove('text-blue-700', 'bg-[#F7F9FA]', 'font-semibold');
                tab.classList.add('text-slate-900', 'font-medium');
            });

            // Show the target content
            document.getElementById(targetId).classList.remove('hidden');

            // Add active class to the clicked tab
            tab.classList.add('text-blue-700', 'bg-[#F7F9FA]', 'font-semibold');
            tab.classList.remove('text-slate-900', 'font-medium');
        });
    });
});





const minRange = document.getElementById("minRange");
const maxRange = document.getElementById("maxRange");
const minValue = document.getElementById("minValue");
const maxValue = document.getElementById("maxValue");
const rangeTrack = document.getElementById("rangeTrack");

const minGap = 10;

function updateRange() {
    let min = parseInt(minRange.value);
    let max = parseInt(maxRange.value);

    // Ensure min & max have a gap of at least `minGap`
    if (max - min < minGap) {
        if (event.target === minRange) {
            minRange.value = max - minGap;
        } else {
            maxRange.value = min + minGap;
        }
    }

    minValue.innerText = minRange.value;
    maxValue.innerText = maxRange.value;

    let minPercent = (minRange.value / 999) * 100;
    let maxPercent = (maxRange.value / 999) * 100;
    rangeTrack.style.left = minPercent + "%";
    rangeTrack.style.right = 100 - maxPercent + "%";
}

// Event listeners for input changes
minRange.addEventListener("input", updateRange);
maxRange.addEventListener("input", updateRange);

updateRange(); // Initialize the UI on load




