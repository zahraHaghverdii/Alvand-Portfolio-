const responsiveIconOpen = document.getElementById("responsive_icon_open")
const responsiveIconClose = document.getElementById("responsive_icon_close")
const nav = document.querySelector('.nav')

responsiveIconOpen.addEventListener('click', ()=> {
    nav.style.width = "250px";
})
responsiveIconClose.addEventListener('click', ()=> {
    nav.style.width = "0";
})



//Scroll bar
let section = document.querySelectorAll('.section')
let navLinks = document.querySelectorAll('.nav li a')
let curentSection = 'home'


window.addEventListener('scroll', () => {
console.log(window.scrollY);

  section.forEach(sec => {
    if (window.scrollY >= (sec.offsetTop - sec.offsetHeight) ) {
      curentSection = sec.id
    }
  })

  navLinks.forEach(navLink => {
    if (navLink.href.includes(curentSection)) {
      document.querySelector('.active').classList.remove('active')
      navLink.classList.add('active')
    }
  })
})




//
let btnLanding = document.getElementById('btn_landing');
let landing = document.querySelector('.landing');

let btnSectuinService = document.getElementById('btn_sectuin_service');
let sectuinService = document.querySelector('.card-servise');

let btnAbout = document.getElementById('btn_about');
let about = document.querySelector('.about');

let btnWorkSamples = document.getElementById('btn_work_samples');
let btnsendworksamples = document.getElementById('btn_send_work_samples');
let sectionWorkSamples = document.querySelector('.titele_work_samples');

let btnContact = document.getElementById('btn_contact');
let btnsendcontact = document.getElementById('btn_send_contact');
let footer = document.querySelector('.footer');

// start 
btnLanding.addEventListener('click', function () {
  landing.scrollIntoView(false);
});

btnSectuinService.addEventListener('click', function () {
  sectuinService.scrollIntoView(false);
});

btnAbout.addEventListener('click', function () {
    about.scrollIntoView(false);
});

btnWorkSamples.addEventListener('click', function () {
    sectionWorkSamples.scrollIntoView(true);
});

btnsendworksamples.addEventListener('click', function () {
    sectionWorkSamples.scrollIntoView(true);
});

btnContact.addEventListener('click', function () {
    footer.scrollIntoView(false);
});

btnsendcontact.addEventListener('click', function () {
    footer.scrollIntoView(false);
});
//end


//start active item navbar
const navItem = document.querySelectorAll('.nav li a')
if (navItem.length) {
  navItem.forEach((item) => {
    item.addEventListener('click', (e) => {
      navItem.forEach((item) => {
          item.classList.remove('active');
      });
      e.preventDefault();
      item.classList.add('active');
    });
  });
}
//end active item navbar

