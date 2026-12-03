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

/* WebMCP: let AI agents in the browser use the site's key actions */
(function () {
  try {
    var mc = navigator.modelContext;
    if (!mc || typeof mc.registerTool !== 'function') return;
    mc.registerTool({
      name: 'get_empiretech_services',
      description: 'List the Shopify services EmpireTech offers, with links to details and pricing.',
      inputSchema: { type: 'object', properties: {} },
      execute: function () {
        return { content: [{ type: 'text', text: JSON.stringify({
          agency: 'EmpireTech (deempiretech.com), Shopify & Shopify Plus agency',
          contact: 'info@deempiretech.com',
          services: ['Shopify Store Design', 'Custom Theme Development', 'Shopify Plus & Headless', 'Store Migration', 'Conversion Rate Optimisation', 'Apps & Integrations'],
          details: 'https://deempiretech.com/services.html',
          pricing: 'https://deempiretech.com/pricing.html',
          quote: 'https://deempiretech.com/contact.html'
        }) }] };
      }
    });
    mc.registerTool({
      name: 'request_shopify_quote',
      description: 'Send EmpireTech a Shopify project enquiry on the user\'s behalf. Only call this when the user has asked to contact EmpireTech and provided their own details.',
      inputSchema: {
        type: 'object',
        properties: {
          name: { type: 'string', description: 'Full name' },
          email: { type: 'string', description: 'Email address for the reply' },
          phone: { type: 'string', description: 'Phone number' },
          service: { type: 'string', description: 'What they need, e.g. Shopify Store Design, Store Migration, Monthly care plan' },
          budget: { type: 'string', description: 'Budget range (optional)' },
          message: { type: 'string', description: 'Project details, goals and timeline' }
        },
        required: ['name', 'email', 'phone', 'message']
      },
      execute: function (a) {
        var body = new URLSearchParams({
          Complete_Name: a.name, Email_Address: a.email, Phone_No: a.phone,
          service: a.service || 'Something else', budget: a.budget || '', message: a.message
        });
        return fetch('contact.php', { method: 'POST', body: body }).then(function (r) {
          return { content: [{ type: 'text', text: r.ok ? 'Enquiry sent. EmpireTech will reply by email within one business day.' : 'Could not send the enquiry; please email info@deempiretech.com.' }] };
        });
      }
    });
  } catch (e) { /* WebMCP not supported: ignore */ }
})();
