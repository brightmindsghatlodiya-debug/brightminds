/**
 * Bright Minds AI — jQuery + Bootstrap interactions
 * Requires: jQuery 3.x, Bootstrap 5 bundle (loaded before this file)
 */
(function ($) {
  'use strict';

  function getBase() {
    var base = $('body').data('base');
    return typeof base === 'string' ? base : '';
  }

  function asset(path) {
    return getBase() + path;
  }

  function renderPartial(selector, file) {
    var $el = $(selector);
    if (!$el.length) return $.Deferred().resolve().promise();
    return $.ajax({ url: asset('partials/' + file), dataType: 'html' })
      .then(function (html) {
        html = html.replace(/\{\{BASE\}\}/g, getBase());
        $el.html(html);
      })
      .fail(function () {
        console.warn('Bright Minds AI: could not load partial', file, '- use a local HTTP server (npx serve .)');
      });
  }

  function setActiveNav() {
    var page = $('body').data('page') || '';
    if (page) {
      $('[data-nav="' + page + '"]').addClass('active');
    }
  }

  function initNavbarScroll() {
    var $nav = $('#mainNavbar');
    if (!$nav.length) return;
    var onScroll = function () {
      $nav.toggleClass('bm-scrolled', $(window).scrollTop() > 16);
    };
    $(window).on('scroll', onScroll);
    onScroll();
  }

  function initCounters() {
    $('.counter').each(function () {
      var $el = $(this);
      if ($el.data('counted')) return;
      var target = parseInt($el.data('target'), 10);
      var suffix = $el.data('suffix') || '';
      var run = function () {
        if ($el.data('counted')) return;
        $el.data('counted', true);
        $({ n: 0 }).animate(
          { n: target },
          {
            duration: 2000,
            step: function (now) {
              $el.text(Math.floor(now) + suffix);
            },
            complete: function () {
              $el.text(target + suffix);
            },
          }
        );
      };
      if ('IntersectionObserver' in window) {
        var obs = new IntersectionObserver(
          function (entries) {
            if (entries[0].isIntersecting) {
              run();
              obs.disconnect();
            }
          },
          { threshold: 0.35 }
        );
        obs.observe(this);
      } else {
        run();
      }
    });
  }

  function initReveal() {
    var $els = $('.reveal');
    if (!('IntersectionObserver' in window)) {
      $els.addClass('visible');
      return;
    }
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            $(e.target).addClass('visible');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    $els.each(function () {
      obs.observe(this);
    });
  }

  function initStickyCta() {
    var $bar = $('.sticky-cta');
    if (!$bar.length) return;
    $(window).on('scroll', function () {
      $bar.toggleClass('visible', $(window).scrollTop() > 500);
    });
  }

  function initLegacyFaq() {
    $('.faq-question').on('click', function () {
      var $item = $(this).closest('.faq-item');
      var $answer = $item.find('.faq-answer');
      var open = $item.hasClass('active');
      $('.faq-item.active').removeClass('active').find('.faq-answer').css('maxHeight', '');
      if (!open) {
        $item.addClass('active');
        $answer.css('maxHeight', $answer[0].scrollHeight + 'px');
      }
    });
  }

  function initTabs() {
    $('.tabs-nav .tab-btn').on('click', function () {
      var $btn = $(this);
      var tab = $btn.data('tab');
      var $nav = $btn.closest('.tabs-nav');
      var $content = $nav.next('.tabs-content').length
        ? $nav.next('.tabs-content')
        : $nav.parent().find('.tabs-content').first();
      $nav.find('.tab-btn').removeClass('active');
      $btn.addClass('active');
      $content.find('.tab-panel').each(function () {
        $(this).toggleClass('active', $(this).data('tab') === tab);
      });
    });
  }

  function initForms() {
    $('form[data-form]').on('submit', function (e) {
      e.preventDefault();
      var $form = $(this);
      var $btn = $form.find('[type="submit"]').first();
      var redirect = $form.data('redirect') || asset('thank-you.html');
      $btn.prop('disabled', true).text('Sending…');
      window.setTimeout(function () {
        window.location.href = redirect;
      }, 900);
    });
  }

  function initPage() {
    initNavbarScroll();
    setActiveNav();
    initCounters();
    initReveal();
    initStickyCta();
    initLegacyFaq();
    initTabs();
    initForms();
  }

  function loadLayout() {
    var d = $.Deferred();
    if (!$('#site-header').length && !$('#site-footer').length) {
      d.resolve();
      return d.promise();
    }
    $.when(
      renderPartial('#site-header', 'header.html'),
      renderPartial('#site-footer', 'footer.html'),
      renderPartial('#site-floating', 'floating.html')
    ).always(function () {
      d.resolve();
    });
    return d.promise();
  }

  $(function () {
    loadLayout().always(initPage);
  });
})(jQuery);
