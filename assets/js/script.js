$(function () {
  // Connected Sequential Hover (Focus Effect)
  const $grid = $('.process-grid-wrapper');
  const $tiles = $('.process-tile');

  $tiles.on('mouseenter', function () {
    $grid.addClass('is-hovering');
    $tiles.removeClass('is-active');
    $(this).addClass('is-active');
  });

  $grid.on('mouseleave', function () {
    $grid.removeClass('is-hovering');
    $tiles.removeClass('is-active');
  });
});

$(function () {
  // Smooth Exclusive FAQ Accordion Toggle
  $('.stray-faq-item .faq-question-btn').on('click', function () {
    const $currentItem = $(this).closest('.stray-faq-item');
    const $currentBody = $currentItem.find('.faq-answer-body');
    const isAlreadyActive = $currentItem.hasClass('active');

    // Close all other items smoothly
    $('.stray-faq-item').not($currentItem).removeClass('active')
      .find('.faq-answer-body').slideUp(280);

    // Toggle selected item
    if (isAlreadyActive) {
      $currentItem.removeClass('active');
      $currentBody.slideUp(280);
    } else {
      $currentItem.addClass('active');
      $currentBody.slideDown(280);
    }
  });
});

$(function () {
  // Billing Cycle Toggle (Monthly vs Annual Switch)
  const $toggleBtn = $('#billingToggle');
  const $labels = $('.toggle-label');
  const $values = $('.dynamic-val');

  function updatePrices(isAnnual) {
    $values.each(function () {
      const $this = $(this);
      const targetVal = isAnnual ? $this.data('annual') : $this.data('monthly');
      
      // Flip fade animation
      $this.css({ opacity: 0, transform: 'translateY(-6px)' });
      setTimeout(function () {
        $this.text(targetVal);
        $this.css({ opacity: 1, transform: 'translateY(0)' });
      }, 160);
    });

    if (isAnnual) {
      $toggleBtn.addClass('annual');
      $labels.filter('[data-billing="annual"]').addClass('is-active');
      $labels.filter('[data-billing="monthly"]').removeClass('is-active');
    } else {
      $toggleBtn.removeClass('annual');
      $labels.filter('[data-billing="monthly"]').addClass('is-active');
      $labels.filter('[data-billing="annual"]').removeClass('is-active');
    }
  }

  $toggleBtn.on('click', function () {
    const isCurrentlyAnnual = $(this).hasClass('annual');
    updatePrices(!isCurrentlyAnnual);
  });

  $labels.on('click', function () {
    const isAnnual = $(this).data('billing') === 'annual';
    updatePrices(isAnnual);
  });
});

$(function () { 
  // Automatically clones items inside .marquee-track so that CSS animation never has blank gaps
  $('.marquee-track').each(function () {
    const $this = $(this);
    const content = $this.html();
    // Duplicate twice for completely seamless seamless looping
    $this.append(content).append(content);
  });
});

$(function () {
  let counterStarted = false;

  function runCounters() {
    const $section = $('.customStatsSection');
    if (!$section.length) return;

    const sectionTop = $section.offset().top;
    const windowBottom = $(window).scrollTop() + $(window).height();

    // Trigger jab section screen pe enter ho
    if (windowBottom > sectionTop + 80 && !counterStarted) {
      counterStarted = true;

      $('.customStatsSection .cs-counter').each(function () {
        const $this = $(this);
        const target = parseInt($this.data('target'), 10);
        const duration = 2000; // 2 seconds

        $({ countNum: 0 }).animate({ countNum: target }, {
          duration: duration,
          easing: 'swing',
          step: function () {
            $this.text(Math.floor(this.countNum));
          },
          complete: function () {
            $this.text(this.countNum);
          }
        });
      });
    }
  }

  // Scroll aur load pe trigger
  $(window).on('scroll load', runCounters);
});

/* 05. scrollTop */
function scrollTopPercentage() {
  const scrollPercentage = () => {
    const scrollTopPos = document.documentElement.scrollTop;
    const calcHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollValue = Math.round((scrollTopPos / calcHeight) * 100);
    const scrollElementWrap = $("#scroll-percentage");

    scrollElementWrap.css("background", `conic-gradient( #000000 ${scrollValue}%, #fff ${scrollValue}%)`);

    // ScrollProgress
    if (scrollTopPos > 100) {
      scrollElementWrap.addClass("active");
    } else {
      scrollElementWrap.removeClass("active");
    }

    if (scrollValue < 99) {
      $("#scroll-percentage-value").text(`${scrollValue}%`);
    } else {
      $("#scroll-percentage-value").html('<i class="fa-solid fa-arrow-up-long"></i>');
    }
  }
  window.onscroll = scrollPercentage;
  window.onload = scrollPercentage;
  // Back to Top
  function scrollToTop() {
    document.documentElement.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }
  $("#scroll-percentage").on("click", scrollToTop);
}
scrollTopPercentage();

 
$(function () {
  const $modal = $('#hvsModal');
  const $iframe = $('#hvsIframe');

  // Yi amfani da cikakken link na embed
  const demoVideoUrl = "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1";

  // Buɗe Bidiyo
  $('#hvsTriggerVideo').on('click', function (e) {
    e.preventDefault();
    $iframe.attr('src', demoVideoUrl);
    $modal.css('display', 'flex').hide().fadeIn(250);
  });

  // Rufe Bidiyo
  $('#hvsModalClose, #hvsModal').on('click', function (e) {
    if (e.target === this || $(e.target).is('#hvsModalClose')) {
      $iframe.attr('src', '');
      $modal.fadeOut(200);
    }
  });
});

$(window).on('load', function () {
    $("body").addClass("page-loaded");
    console.log("loaded")
});