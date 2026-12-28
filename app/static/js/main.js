/*---- Default JS INDEXING

    01.serviceWidget();
    02.swiperJs();
    03.wowActive();
    04.particlesInit();
    05.counterUp();
    06.tmpVedioActivation();
    07.stickyHeader();
    08.smoothScroll();
    09.menuCurrentLink();
    10.radialProgress();
    11.fonklsAnimation();
    12.rightDemo();
    13.tpm_mobileMenuActive();
    14.stickyToTop();
    15.tmpcustomAnimation();
    16.popupMobileMenu();
    17.contactForm();

----*/

/*----------------------
    Security Features
----------------------*/
(function() {
    // Prevent right-click
    document.addEventListener('contextmenu', function(e) {
        if (!e.target.closest('#contact-message')) {
            e.preventDefault();
            return false;
        }
    });

    // Prevent keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Allow normal typing in contact form
        if (e.target.closest('#contact-message')) {
            return true;
        }

        // Prevent common dev tools shortcuts
        if (e.ctrlKey || e.metaKey) {
            switch (e.key.toLowerCase()) {
                case 'u': // View source
                case 's': // Save
                case 'i': // Inspect
                case 'j': // Console
                case 'c': // Copy
                case 'v': // Paste
                case 'f12': // Dev tools
                case 'a': // Select all
                    e.preventDefault();
                    return false;
            }
        }
    });

    // Prevent drag and drop
    document.addEventListener('dragstart', function(e) {
        if (!e.target.closest('#contact-message')) {
            e.preventDefault();
            return false;
        }
    });

    // Prevent selection
    document.addEventListener('selectstart', function(e) {
        if (!e.target.closest('#contact-message')) {
            e.preventDefault();
            return false;
        }
    });

    // Prevent mouse selection
    document.addEventListener('mousedown', function(e) {
        if (!e.target.closest('#contact-message')) {
            if (e.detail > 1) { // Prevent double click selection
                e.preventDefault();
                return false;
            }
        }
    });

    // Anti-debugging techniques
    setInterval(function() {
        // Check if dev tools is open
        const threshold = 160;
        const widthThreshold = window.outerWidth - window.innerWidth > threshold;
        const heightThreshold = window.outerHeight - window.innerHeight > threshold;
        
        if (widthThreshold || heightThreshold) {
            // Optional: You can add additional actions here
            console.clear();
        }
    }, 1000);

    // Disable console.log in production
    if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
        console.log = function() {};
        console.debug = function() {};
        console.info = function() {};
        console.warn = function() {};
        console.error = function() {};
    }

    // Additional selection prevention
    document.onselectstart = function(e) {
        if (!e.target.closest('#contact-message')) {
            return false;
        }
    };
    
    // Prevent selection via touch
    document.addEventListener('touchstart', function(e) {
        if (!e.target.closest('#contact-message')) {
            if (e.touches.length > 1) { // Prevent multi-touch selection
                e.preventDefault();
                return false;
            }
        }
    });
})();

(function ($) {
  "use strict";

  // Register GSAP plugins
  gsap.registerPlugin(ScrollTrigger, SplitText);

  var tmPk = {
    m: function (e) {
      tmPk.d();
      tmPk.methods();
    },

    d: function (e) {
      (this._window = $(window)),
        (this._document = $(document)),
        (this._body = $("body")),
        (this._html = $("html"));
    },

    methods: function (e) {
      tmPk.serviceWidget();
      tmPk.swiperJs();
      tmPk.wowActive();
      tmPk.particlesInit();
      tmPk.tmpVedioActivation();
      tmPk.stickyHeader();
      tmPk.smoothScroll();
      tmPk.menuCurrentLink();
      tmPk.rollingText();
      tmPk.radialProgress();
      tmPk.fonklsAnimation();
      tmPk.rightDemo();
      tmPk.tpm_mobileMenuActive();
      tmPk.stickyToTop();
      tmPk.tmpcustomAnimation();
      tmPk.popupMobileMenu();
      tmPk.preloaderWithBannerActivation();
      tmPk.animationOnHover();
      tmPk.odoMeter();
      tmPk.tiltAnimation();
      tmPk.onePageNav();
    },

    serviceWidget: function () {
      function serviceAnimation() {
        var $servicesWidget = $(".services-widget");
        var $activeBg = $servicesWidget.find(".active-bg");

        function updateActiveService($element) {
          if (!$element.length) return;

          var rect = $element[0].getBoundingClientRect();
          var topOff =
            rect.top - $servicesWidget[0].getBoundingClientRect().top;
          var height = $element.outerHeight();

          var $closestServiceItem = $element.closest(".service-item");
          if ($closestServiceItem.length) {
            $closestServiceItem.removeClass("mleave");
          }

          $servicesWidget.find(".service-item").each(function () {
            var $item = $(this);
            if (!$item.is($closestServiceItem)) {
              $item.addClass("mleave");
            }
          });

          $activeBg.css({
            top: topOff + "px",
            height: height + "px",
          });
        }

        $servicesWidget.on("mouseenter", ".service-item", function () {
          updateActiveService($(this));
        });

        $servicesWidget.on("mouseleave", function () {
          var $currentElement = $servicesWidget.find(".current");
          updateActiveService($currentElement);

          $servicesWidget.find(".service-item").each(function () {
            var $item = $(this);
            if (!$item.is($currentElement.closest(".service-item"))) {
              $item.removeClass("mleave");
            }
          });
        });

        // Initial call
        updateActiveService($servicesWidget.find(".current"));

        $servicesWidget.on("click", ".service-item", function () {
          $servicesWidget.find(".service-item").removeClass("current");
          $(this).addClass("current");
        });
      }

      // Initialize serviceAnimation
      serviceAnimation();
    },

    swiperJs: function () {
      $(document).ready(function () {
        var swiper = new Swiper(".testimonial-swiper", {
          // slidesPerView: 2,
          spaceBetween: 50,
          loop: true,
          navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          },
          breakpoints: {
            0: {
              slidesPerView: 1,
            },
            800: {
              slidesPerView: 2,
            },
          },
        });
      });
      $(document).ready(function () {
        var swiper = new Swiper(".testimonial-swiper-v2", {
          slidesPerView: 2.5,
          spaceBetween: 30,
          freeMode: true,
          centeredSlides: true,
          loop: true,
          autoHeight: true,
          loopAddBlankSlides: true,
          pagination: {
            el: ".tmp-swiper-pagination",
            clickable: true,
          },
          autoplay: {
            delay: 2500,
            disableOnInteraction: false,
          },
          breakpoints: {
            0: {
              slidesPerView: 1,
              centeredSlides: true, // Enable centering for smaller screens as well
            },
            767: {
              slidesPerView: 2,
              centeredSlides: true, // Enable centering for larger screens
            },
          },
        });
      });

      $(document).ready(function () {
        var swiper = new Swiper(".project-details-swiper", {
          slidesPerView: 2,
          spaceBetween: 30,
          loop: true,
          navigation: {
            nextEl: ".project-swiper-button-next",
            prevEl: ".project-swiper-button-prev",
          },
          breakpoints: {
            0: {
              slidesPerView: 1,
            },
            500: {
              slidesPerView: 2,
            },
          },
        });
      });
      $(document).ready(function () {
        var swiper = new Swiper(".swiper-testimonials-2", {
          slidesPerView: 2,
          spaceBetween: 30,
          navigation: {
            nextEl: ".project-swiper-button-next",
            prevEl: ".project-swiper-button-prev",
          },
          loop: true,
          autoplay: {
            delay: 2500,
            disableOnInteraction: false,
          },
          breakpoints: {
            0: {
              slidesPerView: 1,
            },
            500: {
              slidesPerView: 2,
            },
          },
        });
      });
    },

    wowActive: function () {
      new WOW().init();
    },

    particlesInit: function () {
      if (document.getElementById('particles-js')) {
        particlesJS('particles-js', {
          "particles": {
            "number": {
              "value": 7,
              "density": {
                "enable": true,
                "value_area": 800
              }
            },
            "color": {
              "value": ["#ffffff"]
            },
            "shape": {
              "type": "star",
              "stroke": {
                "width": 0,
                "color": "#000000"
              },
              "polygon": {
                "nb_sides": 5
              },
              "image": {
                "src": "img/github.svg",
                "width": 100,
                "height": 100
              }
            },
            "opacity": {
              "value": 0.8,
              "random": true,
              "anim": {
                "enable": false,
                "speed": 1,
                "opacity_min": 0.1,
                "sync": false
              }
            },
            "size": {
              "value": 3,
              "random": true,
              "anim": {
                "enable": false,
                "speed": 20,
                "size_min": 0.1,
                "sync": false
              }
            },
            "line_linked": {
              "enable": false,
              "distance": 150,
              "color": "#ffffff",
              "opacity": 0.4,
              "width": 1
            },
            "move": {
              "enable": true,
              "speed": 6,
              "direction": "none",
              "random": false,
              "straight": false,
              "out_mode": "out",
              "attract": {
                "enable": false,
                "rotateX": 600,
                "rotateY": 1200
              }
            }
          },
          "interactivity": {
            "detect_on": "canvas",
            "events": {
              "onhover": {
                "enable": true,
                "mode": "repulse"
              },
              "onclick": {
                "enable": true,
                "mode": "push"
              },
              "resize": true
            },
            "modes": {
              "grab": {
                "distance": 400,
                "line_linked": {
                  "opacity": 1
                }
              },
              "bubble": {
                "distance": 800,
                "size": 40,
                "duration": 2,
                "opacity": 8,
                "speed": 3
              },
              "repulse": {
                "distance": 200
              },
              "push": {
                "particles_nb": 4
              },
              "remove": {
                "particles_nb": 2
              }
            }
          },
          "retina_detect": true,
          "config_demo": {
            "hide_card": false,
            "background_color": "#b61924",
            "background_image": "",
            "background_position": "50% 50%",
            "background_repeat": "no-repeat",
            "background_size": "cover"
          }
        });
      }
    },

    tmpVedioActivation: function (e) {
      $(".play-video").on("click", function (e) {
        e.preventDefault();
        $(".video-overlay").addClass("open");
        $(".video-overlay").append(
          '<iframe width="560" height="515" src="https://www.youtube.com/embed/8NJWZpC51Tg?si=Wu_uoN3F0HADlEQp" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>'
        );
      });

      $(".video-overlay, .video-overlay-close").on("click", function (e) {
        e.preventDefault();
        close_video();
      });

      $(document).keyup(function (e) {
        if (e.keyCode === 27) {
          close_video();
        }
      });

      function close_video() {
        $(".video-overlay.open").removeClass("open").find("iframe").remove();
      }
    },

    // sticky header activation
    menuCurrentLink: function () {
      // Initialize with the current hash or default to home
      var currentHash = window.location.hash || "#home";
      
      // Set the initial active menu item based on the hash
      if (currentHash) {
        $(".tmp-mainmenu li").removeClass("current");
        $(".tmp-mainmenu li a[href='" + currentHash + "']").parent().addClass("current");
      }
    },

    stickyHeader: function (e) {
      $(window).scroll(function () {
        if ($(this).scrollTop() > 150) {
          $(".header--sticky").addClass("sticky");
        } else {
          $(".header--sticky").removeClass("sticky");
        }
      });
    },

    popupMobileMenu: function (e) {
      // Fix for the hamburger menu button
      $(".hamberger-menu").on("click", function (e) {
        e.preventDefault();
        $(".tmp-popup-mobile-menu").addClass("active");
      });

      // Alternative selector for the button itself
      $(".humberger_menu_active").on("click", function (e) {
        e.preventDefault();
        $(".tmp-popup-mobile-menu").addClass("active");
      });

      $(".close-menu").on("click", function (e) {
        e.preventDefault();
        $(".tmp-popup-mobile-menu").removeClass("active");
        $(".tmp-popup-mobile-menu .tmp-mainmenu .has-dropdown > a")
          .siblings(".submenu")
          .removeClass("active")
          .slideUp("400");
        $(".tmp-popup-mobile-menu .tmp-mainmenu .has-dropdown > a").removeClass(
          "open"
        );
      });

      // Close mobile menu when clicking on menu items
      $(".tmp-popup-mobile-menu .tmp-mainmenu li a").on("click", function(e) {
        $(".tmp-popup-mobile-menu").removeClass("active");
      });

      // Close mobile menu when clicking outside
      $(document).on("click", function (e) {
        var container = $(
          ".tmp-popup-mobile-menu, .hamberger-menu, .humberger_menu_active"
        );
        if (!container.is(e.target) && container.has(e.target).length === 0) {
          $(".tmp-popup-mobile-menu").removeClass("active");
          $(".tmp-popup-mobile-menu .tmp-mainmenu .has-dropdown > a")
            .siblings(".submenu")
            .removeClass("active")
            .slideUp("400");
          $(".tmp-popup-mobile-menu .tmp-mainmenu .has-dropdown > a").removeClass(
            "open"
          );
        }
      });

      $(".tmp-popup-mobile-menu .tmp-mainmenu .has-dropdown > a").on(
        "click",
        function (e) {
          e.preventDefault();
          $(this).siblings(".submenu").toggleClass("active").slideToggle("400");
          $(this).toggleClass("open");
        }
      );
    },

    tpm_mobileMenuActive: function (e) {
      $(".tmp_button_active").on("click", function (e) {
        e.preventDefault();
        $(".tmp_side_bar").addClass("tmp_side_bar_open");
        $("body").addClass("sidemenu-active");
        // tmPk._html.css({
        //   overflow: "hidden",
        // });
      });

      $(".close_side_menu_active").on("click", function (e) {
        e.preventDefault();
        $(".tmp_side_bar").removeClass("tmp_side_bar_open");
        $("body").removeClass("sidemenu-active");
        tmPk._html.css({
          overflow: "",
        });
      });
    },

    smoothScroll: function (e) {
      $(document).on("click", '.onepage a[href^="#"]', function (event) {
        event.preventDefault();
        $("html, body").animate(
          {
            scrollTop: $($.attr(this, "href")).offset().top,
          },
          2000
        );
      });
    },

    rollingText: function () {
      let elements = document.querySelectorAll(".rolling-text");

      elements.forEach((element) => {
        let innerText = element.innerText;
        element.innerHTML = "";

        let textContainer = document.createElement("div");
        textContainer.classList.add("block");

        for (let letter of innerText) {
          let span = document.createElement("span");
          span.innerText = letter.trim() === "" ? "\xa0" : letter;
          span.classList.add("letter");
          textContainer.appendChild(span);
        }

        element.appendChild(textContainer);
        element.appendChild(textContainer.cloneNode(true));
      });

      elements.forEach((element) => {
        element.addEventListener("mouseover", () => {
          element.classList.remove("play");
        });
      });
    },

    radialProgress: function () {
      $("svg.radial-progress").each(function (index, value) {
        $(this).find($("circle.bar--animated")).removeAttr("style");
        // Get element in Veiw port
        var elementTop = $(this).offset().top;
        var elementBottom = elementTop + $(this).outerHeight();
        var viewportTop = $(window).scrollTop();
        var viewportBottom = viewportTop + $(window).height();

        if (elementBottom > viewportTop && elementTop < viewportBottom) {
          var percent = $(value).data("countervalue");
          var radius = $(this).find($("circle.bar--animated")).attr("r");
          var circumference = 2 * Math.PI * radius;
          var strokeDashOffset =
            circumference - (percent * circumference) / 100;
          $(this)
            .find($("circle.bar--animated"))
            .animate({ "stroke-dashoffset": strokeDashOffset }, 2800);
        }
      });
    },

    tmpcustomAnimation: function () {
      return {
        init: function () {
          this.animates();
        },
        animates: function () {
          var animates = $(".tmp-scroll-trigger");
          if (animates.length > 0) {
            animates.each(function () {
              $(this).on("animationend", function (e) {
                setTimeout(function () {
                  $(e.target).attr("animation-end", "");
                }, 1000);
              });
            });
          }
        },
      };
    },

    rightDemo: function (e) {
      $(".show-demo").on("click", function (e) {
        $(".demo-modal-area").addClass("open");
      });
      $(".demo-close-btn").on("click", function (e) {
        $(".demo-modal-area").removeClass("open");
      });
      $(".popuptab-area li a.demo-dark").on("click", function (e) {
        $(".demo-modal-area").addClass("dark-version");
        $(".demo-modal-area").removeClass("active-light");
      });
      $(".popuptab-area li a.demo-light").on("click", function (e) {
        $(".demo-modal-area").removeClass("dark-version");
        $(".demo-modal-area").addClass("active-light");
      });
    },

    onePageNav: function () {
      if ($('.onepagenav').length) {
        $('.onepagenav').onePageNav({
          currentClass: 'current',
          changeHash: true,
          scrollSpeed: 750,
          scrollThreshold: 0.2,
          filter: '',
          easing: 'swing',
          begin: function() {
            // Close mobile menu when navigation starts
            $(".tmp-popup-mobile-menu").removeClass("active");
          },
          end: function() {
            // Callback after scroll animation completes
          },
          scrollChange: function($currentListItem) {
            // Callback after active menu item changes
          }
        });
      }
    },

    // two scroll spy
    smothScroll: function () {
      // Handle clicks on elements with smoth-animation class that aren't handled by onePageNav
      $(document).on("click", ".smoth-animation:not(.onepagenav a, .onepagenav-click a)", function (event) {
        event.preventDefault();
        var target = $($.attr(this, "href"));
        
        if (target.length) {
          // Close mobile menu if open
          $(".tmp-popup-mobile-menu").removeClass("active");
          
          // Smooth scroll to the target
          $("html, body").animate(
            {
              scrollTop: target.offset().top - 80,
            },
            750,
            "swing"
          );
        }
      });
    },

    fonklsAnimation: function () {
      // Only run if we have the banner section
      if (document.querySelector('.tmp-banner-one-area')) {
        gsap.timeline()
          .to(".banner-one-main-wrapper", {
            opacity: 1,
            duration: 1,
            delay: 0.5,
            y: 0
          });

        // Only run split text if we have the title element
        if (document.querySelector('.tmp-banner-one-area .title')) {
          const title = new SplitText(".tmp-banner-one-area .title", {
            type: "chars, words"
          });
          gsap.from(title.chars, {
            duration: 1,
            y: 70,
            opacity: 0,
            stagger: 0.03
          });
        }
      }
    },

    stickyToTop: function (e) {
      $(".tmp-sticky-top").css({
        top: 25,
      });
    },

    preloaderWithBannerActivation: function () {
      document.addEventListener("DOMContentLoaded", function () {
        // Select all title and subtitle elements
        const heroTitles = document.querySelectorAll(".tmp-title-split");
        const heroSubtitles = document.querySelectorAll(".hero__sub-title");
      
        // Loop through each pair of title and subtitle
        heroTitles.forEach((title, index) => {
          const subtitle = heroSubtitles[index]; // Match title with subtitle (if in pairs)
      
          // Split the text for both title and subtitle
          const splitTitle = new SplitText(title, { type: "chars" });
          const splitSubtitle = subtitle
            ? new SplitText(subtitle, { type: "chars words" })
            : null;
      
          // Create a timeline for each title and subtitle
          gsap.timeline({
            scrollTrigger: {
              trigger: title, // Trigger animation when the current title comes into view
              start: "top 80%", // Start when the top of the element reaches 80% of the viewport height
              end: "bottom 60%", // Optional: Define when animation ends
              toggleActions: "play none none none", // Play only once
              // markers: true // Uncomment for debugging
            },
          })
            .from(splitTitle.chars, {
              duration: 0.2,
              x: -10,
              autoAlpha: .02,
              stagger: 0.02,
            })
            .from(
              splitSubtitle ? splitSubtitle.words : [],
              {
                duration: 0.8,
                x: 100,
                autoAlpha: 0,
                stagger: 0.01,
              },
              "-=1" // Overlap with the previous animation
            );
        });
      });
      document.addEventListener("DOMContentLoaded", function () {
        // Select all title and subtitle elements
        const heroTitles = document.querySelectorAll(".tmp-title-split-2");
        const heroSubtitles = document.querySelectorAll(".hero__sub-title");
      
        // Loop through each pair of title and subtitle
        heroTitles.forEach((title, index) => {
          const subtitle = heroSubtitles[index]; // Match title with subtitle (if in pairs)
      
          // Split the text for both title and subtitle
          const splitTitle = new SplitText(title, { type: "chars" });
          const splitSubtitle = subtitle
            ? new SplitText(subtitle, { type: "chars words" })
            : null;
      
          // Create a timeline for each title and subtitle
          gsap.timeline({
            scrollTrigger: {
              trigger: title, // Trigger animation when the current title comes into view
              start: "top 80%", // Start when the top of the element reaches 80% of the viewport height
              end: "bottom 60%", // Optional: Define when animation ends
              toggleActions: "play none none none", // Play only once
              // markers: true // Uncomment for debugging
            },
          })
            .from(splitTitle.chars, {
              duration: 0.2,
              x: -10,
              autoAlpha: .06,
              stagger: 0.01,
            })
            .from(
              splitSubtitle ? splitSubtitle.words : [],
              {
                duration: 0.2,
                x: 100,
                autoAlpha: .06,
                stagger: 0.01,
              },
              "-=1" // Overlap with the previous animation
            );
        });
      });
      
      // Animate the loader pattern
      document.addEventListener("DOMContentLoaded", function () {
        const loaderPattern = document.querySelector(".loader-bg-pattern");
        if (loaderPattern) {
          // Create a timeline for the loader pattern
          gsap.timeline({
            repeat: -1,
            yoyo: true
          })
          .to(".loader-bg-pattern .box", {
            scale: 1.05,
            duration: 2,
            stagger: 0.1,
            ease: "power1.inOut"
          })
          .to(".loader-bg-pattern .logo svg", {
            scale: 1.1,
            rotation: 5,
            duration: 3,
            ease: "sine.inOut"
          }, "-=2");
        }
      });
        
    },

    animationOnHover: function () {
      let cards = document.querySelectorAll('.tmponhover');
      cards.forEach((tmpOnHover) => {
        tmpOnHover.onmousemove = function (e) {
          let x = e.pageX - tmpOnHover.offsetLeft;
          let y = e.pageY - tmpOnHover.offsetTop;
          tmpOnHover.style.setProperty('--x', x + 'px');
          tmpOnHover.style.setProperty('--y', y + 'px');
        };
      });
    },

    odoMeter: function () {

      $(document).ready(function () {
        function isInViewport(element) {
          const rect = element.getBoundingClientRect();
          return (
            rect.top >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight)
          );
        }

        function triggerOdometer(element) {
          const $element = $(element);
          if (!$element.hasClass('odometer-triggered')) {
            const countNumber = $element.attr('data-count');
            $element.html(countNumber);
            $element.addClass('odometer-triggered'); // Add a class to prevent re-triggering
          }
        }

        function handleOdometer() {
          $('.odometer').each(function () {
            if (isInViewport(this)) {
              triggerOdometer(this);
            }
          });
        }

        // Check on page load
        handleOdometer();

        // Check on scroll
        $(window).on('scroll', function () {
          handleOdometer();
        });
      });


    },

    titleSplit_2: function(){
      if ($('.tmp-title-split').length) {				
        let	 staggerAmount 		= 0.03,
           translateXValue	= 20,
           delayValue 		= 0.1,
           easeType 			= "power2.out",
           animatedTextElements = document.querySelectorAll('.tmp-title-split');
        
        animatedTextElements.forEach((element) => {
          let animationSplitText = new SplitText(element, { type: "chars, words" });
            gsap.from(animationSplitText.chars, {
              duration: 1,
              delay: delayValue,
              x: translateXValue,
              autoAlpha: 0,
              stagger: staggerAmount,
              ease: easeType,
              scrollTrigger: { trigger: element, start: "top 85%"},
            });
        });		
      }
    },

    tiltAnimation: function(){

      $(document).ready(function(){
        let lengthTilt = document.getElementsByClassName('tilt-container');
        if(lengthTilt.length){
          const container = document.querySelector(".tilt-container");
          const card = document.querySelector(".tilt-card");
      
          container.addEventListener("mousemove", (e) => {
            const xPos = (window.innerWidth / 2 - e.pageX) / 80;
            const yPos = (window.innerHeight / 2 - e.pageY) / 80;
      
            card.style.transform = `rotateX(${yPos}deg) rotateY(${xPos}deg)`;
          });
      
          container.addEventListener("mouseenter", () => {
            card.style.transition = "none";
          });
      
          container.addEventListener("mouseleave", () => {
            card.style.transition = "transform 0.3s";
            card.style.transform = "none";
          });
        }
      });



    },

  };

  tmPk.m();
})(jQuery, window);


// Back To Top style here
function initBackToTop() {
  var box = document.querySelector(".back-to-top-box");
  if (!box) return;

  var water = box.querySelector(".water");
  if (!water) return;

  var documentHeight = document.documentElement.scrollHeight;

  window.addEventListener('scroll', function() {
    var scrollPosition = window.scrollY;
    var percent = Math.min(
      Math.floor((scrollPosition / documentHeight) * 100),
      100
    );

    if (scrollPosition >= 200) {
      box.style.display = 'block';
      box.classList.add('active');
      if (water) {
        water.style.transform = "translate(0," + (100 - percent) + "%)";
      }
    } else {
      box.style.display = 'none';
      box.classList.remove('active');
    }
  });

  box.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Initialize back to top button
document.addEventListener('DOMContentLoaded', function() {
  initBackToTop();
});

document.addEventListener('DOMContentLoaded', function() {
  var box = document.querySelector(".scrollToTop");
  if (box) {
    var water = box.querySelector(".water");

    window.addEventListener('scroll', function() {
      var scrollPosition = window.scrollY;
      var percent = Math.min(
        Math.floor((scrollPosition / document.documentElement.scrollHeight) * 100),
        100
      );
      
      if (water) {
        water.style.transform = "translate(0," + (100 - percent) + "%)";
      }

      if (scrollPosition >= 200) {
        box.style.display = 'block';
        box.classList.add('active');
      } else {
        box.style.display = 'none';
        box.classList.remove('active');
      }
    });

    // Add click event listener to scroll to top
    box.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Preloader functionality
  function removePreloader() {
    document.body.classList.remove("preloader-active");
  }

  document.body.classList.add("preloader-active");
  window.addEventListener('load', function() {
    removePreloader();
  });
});
