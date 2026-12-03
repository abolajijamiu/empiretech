/* EmpireTech site scripts (loaded after script.js) */
$(function () {
  // Mobile menu
  var $menu = $('#mobileMenu');
  $('.nav-toggle').on('click', function () {
    $menu.addClass('open');
    $('body').addClass('menu-open');
  });
  $('.mobile-menu-close, #mobileMenu a').on('click', function () {
    $menu.removeClass('open');
    $('body').removeClass('menu-open');
  });
  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') { $menu.removeClass('open'); $('body').removeClass('menu-open'); }
  });

  // Portfolio filters
  $('.work-filter').on('click', function () {
    var filter = $(this).data('filter');
    $('.work-filter').removeClass('active');
    $(this).addClass('active');
    $('.work-item').each(function () {
      var cats = String($(this).data('cat') || '');
      var show = filter === 'all' || cats.split(' ').indexOf(filter) !== -1;
      $(this).toggleClass('is-hidden', !show);
    });
  });

  // Success-rate card on the contact hero
  var $bar = $('#progressBar');
  if ($bar.length) {
    var totalBars = 36, activeBars = 22, targetPercent = 148;
    for (var i = 0; i < totalBars; i++) { $bar.append('<div class="bar-segment"></div>'); }
    $({ n: 0 }).animate({ n: targetPercent }, {
      duration: 1200, easing: 'swing',
      step: function () { $('#counter').text('+' + Math.floor(this.n) + '%'); },
      complete: function () { $('#counter').text('+' + targetPercent + '%'); }
    });
    var $segments = $bar.find('.bar-segment');
    for (var j = 0; j < activeBars; j++) {
      (function (k) { setTimeout(function () { $segments.eq(k).addClass('active'); }, k * 35); })(j);
    }
  }

  // Pre-select a service in the quote form via ?service=...
  var params = new URLSearchParams(window.location.search);
  var svc = params.get('service');
  if (svc) { $('#quoteService').val(svc); }

  // Footer year
  $('.js-year').text(new Date().getFullYear());
});
