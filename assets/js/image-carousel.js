/* Independent, manually operated project carousels with a native dialog preview. */
(function () {
  'use strict';

  var preview;
  var previewImage;
  var previewCaption;
  var returnFocus;
  var previousOverflow;

  function openPreview(slide) {
    if (!preview) {
      preview = document.createElement('dialog');
      preview.className = 'project-lightbox';
      preview.setAttribute('aria-label', 'Project image preview');

      var close = document.createElement('button');
      close.type = 'button';
      close.className = 'project-lightbox__close';
      close.textContent = 'Close';
      close.addEventListener('click', function () { preview.close(); });
      previewImage = document.createElement('img');
      previewCaption = document.createElement('p');
      preview.append(close, previewImage, previewCaption);
      document.body.appendChild(preview);

      preview.addEventListener('click', function (event) {
        if (event.target === preview) preview.close();
      });
      preview.addEventListener('close', function () {
        document.body.style.overflow = previousOverflow;
        previewImage.removeAttribute('src');
        if (returnFocus && returnFocus.isConnected) returnFocus.focus({ preventScroll: true });
      });
    }

    var image = slide.querySelector('img');
    returnFocus = slide;
    previousOverflow = document.body.style.overflow;
    previewImage.src = slide.dataset.full || image.src;
    previewImage.alt = image.alt;
    previewCaption.textContent = image.alt;
    preview.showModal();
    document.body.style.overflow = 'hidden';
  }

  document.querySelectorAll('[data-carousel]').forEach(function (carousel) {
    var slides = Array.from(carousel.querySelectorAll('[data-carousel-slide]'));
    if (!slides.length) return;
    var dots = Array.from(carousel.querySelectorAll('[data-carousel-dot]'));
    var status = carousel.querySelector('[data-carousel-status]');
    var viewport = carousel.querySelector('.project-carousel__viewport');
    var current = 0;
    var pointer = null;
    var ignoreClickUntil = 0;

    function show(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, i) { slide.hidden = i !== current; });
      dots.forEach(function (dot, i) {
        dot.setAttribute('aria-current', String(i === current));
      });
      status.textContent = 'Image ' + (current + 1) + ' of ' + slides.length;
    }

    if (slides.length > 1) {
      carousel.querySelectorAll('[data-carousel-previous], [data-carousel-next], .project-carousel__dots').forEach(function (control) {
        control.hidden = false;
      });
      carousel.querySelector('[data-carousel-previous]').addEventListener('click', function () { show(current - 1); });
      carousel.querySelector('[data-carousel-next]').addEventListener('click', function () { show(current + 1); });
      dots.forEach(function (dot, i) {
        dot.addEventListener('click', function () { show(i); });
      });

      carousel.addEventListener('keydown', function (event) {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        var wasSlide = slides.includes(document.activeElement);
        show(current + (event.key === 'ArrowRight' ? 1 : -1));
        if (wasSlide) slides[current].focus({ preventScroll: true });
      });

      viewport.addEventListener('pointerdown', function (event) {
        if (event.pointerType === 'mouse' || !event.isPrimary || !event.target.closest('[data-carousel-slide]')) return;
        pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
        viewport.setPointerCapture(event.pointerId);
      });
      viewport.addEventListener('pointerup', function (event) {
        if (!pointer || pointer.id !== event.pointerId) return;
        var dx = event.clientX - pointer.x;
        var dy = event.clientY - pointer.y;
        pointer = null;
        // Horizontal swipes switch images; vertical gestures remain page scrolling.
        if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          ignoreClickUntil = Date.now() + 500;
          show(current + (dx < 0 ? 1 : -1));
          event.preventDefault();
        } else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
          // Pointer capture retargets the generated click to the viewport.
          ignoreClickUntil = Date.now() + 500;
          openPreview(slides[current]);
        }
      });
      viewport.addEventListener('pointercancel', function () { pointer = null; });
    }

    slides.forEach(function (slide) {
      slide.addEventListener('click', function () {
        if (Date.now() >= ignoreClickUntil) openPreview(slide);
      });
    });
    show(0);
  });
}());
