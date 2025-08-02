//  start work samples    
var swiper = new Swiper(".mySwiper", {
  slidesPerView: 1,
  spaceBetween: 30,
  rewind: true,
  loop: true,
  autoplay: {
    delay: 2700,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
     430: {
      slidesPerView: 1.4,
      spaceBetween: 100,
    },
    720: {
      slidesPerView: 1.5,
      spaceBetween: 30,
    },
    880: {
      slidesPerView: 2.5,
      spaceBetween: 30,
    },
      1053: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
  },
});
// end work samples


// start counters
let counters = document.querySelectorAll(".counters .counter");
function pluscountersFunc() {
  counters.forEach((number) => {
    let countersTarget = number.dataset.target;
    // console.log(countersTarget);
    // console.log(number.textContent);
    let count = setInterval(() => {
      number.textContent++;
      if (number.textContent === countersTarget) {
        clearInterval(count);
      }
    }, 4000 / countersTarget)
  })
}
pluscountersFunc()
// window.addEventListener('scroll', pluscountersFunc);
// end counters



AOS.init();