(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var body = document.body;
    var isTouch = matchMedia('(hover: none)').matches;

    var burger = document.querySelector('.h-burger');
    if (burger) {
      burger.addEventListener('click', function () {
        body.classList.toggle('nav-open');
        var expanded = body.classList.contains('nav-open');
        burger.setAttribute('aria-expanded', expanded);
      });
    }

    var navItems = document.querySelectorAll('.h-nav > li.has-mega');
    navItems.forEach(function (li) {
      var btn = li.querySelector(':scope > button');
      if (!btn) return;

      btn.addEventListener('click', function (e) {
        var isMobile = window.matchMedia('(max-width: 960px)').matches;
        if (isMobile) {
          e.preventDefault();
          var wasOpen = li.classList.contains('is-open');
          navItems.forEach(function (other) { other.classList.remove('is-open'); });
          if (!wasOpen) li.classList.add('is-open');
          btn.setAttribute('aria-expanded', li.classList.contains('is-open'));
        } else {
          var wasOpen = li.classList.contains('is-open');
          navItems.forEach(function (other) {
            other.classList.remove('is-open');
            var b = other.querySelector(':scope > button');
            if (b) b.setAttribute('aria-expanded', 'false');
          });
          if (!wasOpen) {
            li.classList.add('is-open');
            btn.setAttribute('aria-expanded', 'true');
          }
        }
      });

      if (!isTouch) {
        li.addEventListener('mouseenter', function () { li.classList.add('is-open'); });
        li.addEventListener('mouseleave', function () { li.classList.remove('is-open'); });
      }
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.h-nav')) {
        navItems.forEach(function (li) { li.classList.remove('is-open'); });
      }
    });

    document.querySelectorAll('.h-right a').forEach(function (a) {
      a.addEventListener('click', function () {
        if (window.matchMedia('(max-width: 960px)').matches) {
          body.classList.remove('nav-open');
        }
      });
    });

    var pagetop = document.querySelector('.pagetop');
    if (pagetop) {
      pagetop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      window.addEventListener('scroll', function () {
        if (window.scrollY > 480) pagetop.classList.add('show');
        else pagetop.classList.remove('show');
      });
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

      document.querySelectorAll('.reveal, .style-sec').forEach(function (el) {
        io.observe(el);
      });
    } else {
      document.querySelectorAll('.reveal, .style-sec').forEach(function (el) {
        el.classList.add('is-visible');
      });
    }
  });
})();
