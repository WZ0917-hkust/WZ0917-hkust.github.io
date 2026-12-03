/* Independent, manually operated project carousels with a native dialog preview. */
(function () {
  'use strict';

  var preview;
  var previewImage;
  var previewCaption;
  var loader;
  var loadingText;
  var progress;
  var progressFill;
  var returnFocus;
  var previousOverflow;
  var request;
  var objectUrl;
  var loadId = 0;

  function cancelLoad() {
    loadId += 1;
    if (request) { request.abort(); request = null; }
    previewImage.removeAttribute('src');
    if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = null; }
  }

  function setProgress(percent) {
    progress.hidden = percent === null;
    if (percent !== null) {
      progress.setAttribute('aria-valuenow', percent);
      progressFill.style.width = percent + '%';
    }
    loadingText.textContent = percent === null ? 'Loading…' : 'Loading… ' + percent + '%';
  }

  function openPreview(slide) {
    if (!preview) {
      preview = document.createElement('dialog');
      preview.className = 'project-lightbox';
      preview.setAttribute('aria-label', 'Image preview');

      var close = document.createElement('button');
      close.type = 'button';
      close.className = 'project-lightbox__close';
      close.textContent = 'Close';
      close.addEventListener('click', function () { preview.close(); });
      previewImage = document.createElement('img');
      previewImage.draggable = false;
      previewCaption = document.createElement('p');
      loader = document.createElement('div');
      loader.className = 'project-lightbox__loading';
      var spinner = document.createElement('span');
      spinner.className = 'project-lightbox__spinner';
      spinner.setAttribute('aria-hidden', 'true');
      loadingText = document.createElement('span');
      loadingText.setAttribute('role', 'status');
      progress = document.createElement('div');
      progress.className = 'project-lightbox__progress';
      progress.setAttribute('role', 'progressbar');
      progress.setAttribute('aria-label', 'Image download');
      progress.setAttribute('aria-valuemin', '0');
      progress.setAttribute('aria-valuemax', '100');
      progressFill = document.createElement('span');
      progress.appendChild(progressFill);
      loader.append(spinner, loadingText, progress);
      preview.append(close, loader, previewImage, previewCaption);
      document.body.appendChild(preview);

      preview.addEventListener('click', function (event) {
        if (event.target === preview) preview.close();
      });
      preview.addEventListener('close', function () {
        cancelLoad();
        document.body.style.overflow = previousOverflow;
        if (returnFocus && returnFocus.isConnected) returnFocus.focus({ preventScroll: true });
      });
    }

    cancelLoad();
    var id = loadId;
    var image = slide.querySelector('img');
    returnFocus = slide;
    previousOverflow = document.body.style.overflow;
    previewImage.hidden = true;
    previewImage.alt = image.alt;
    // Captions are opt-in; accessible alt text is never displayed as a caption.
    var caption = (slide.dataset.caption || '').trim();
    previewCaption.textContent = caption;
    previewCaption.hidden = !caption;
    loader.hidden = false;
    loader.classList.remove('is-error');
    preview.setAttribute('aria-busy', 'true');
    setProgress(null);
    preview.showModal();
    document.body.style.overflow = 'hidden';

    function failed() {
      if (id !== loadId) return;
      preview.setAttribute('aria-busy', 'false');
      loader.classList.add('is-error');
      progress.hidden = true;
      loadingText.textContent = 'Unable to load image. Please close and try again.';
    }

    var xhr = new XMLHttpRequest();
    request = xhr;
    xhr.open('GET', slide.dataset.full || image.src);
    xhr.responseType = 'blob';
    xhr.onprogress = function (event) {
      if (id !== loadId) return;
      setProgress(event.lengthComputable && event.total > 0
        ? Math.min(100, Math.floor(event.loaded / event.total * 100)) : null);
    };
    xhr.onerror = failed;
    xhr.onload = function () {
      if (id !== loadId) return;
      if (xhr.status < 200 || xhr.status >= 300) { failed(); return; }
      setProgress(100);
      loadingText.textContent = 'Preparing image… 100%';
      objectUrl = URL.createObjectURL(xhr.response);
      previewImage.src = objectUrl;
      previewImage.decode().then(function () {
        if (id !== loadId) return;
        previewImage.hidden = false;
        loader.hidden = true;
        preview.setAttribute('aria-busy', 'false');
      }).catch(failed);
    };
    xhr.send();
  }

  // Discourage common image-saving gestures without interfering with text copying.
  function imageTarget(target) {
    return target.closest('img, .photo-albums__cover, [data-image-preview], [data-carousel-slide]');
  }
  document.addEventListener('contextmenu', function (event) {
    if (imageTarget(event.target)) event.preventDefault();
  });
  document.addEventListener('dragstart', function (event) {
    if (imageTarget(event.target)) event.preventDefault();
  });
  document.addEventListener('copy', function (event) {
    var selection = window.getSelection();
    if (selection && selection.rangeCount &&
        selection.getRangeAt(0).cloneContents().querySelector('img')) event.preventDefault();
  });

  document.querySelectorAll('[data-photo-albums]').forEach(function (albums) {
    var covers = Array.from(albums.querySelectorAll('[data-album-toggle]'));
    var root = document.documentElement;
    var originalAnchor = root.style.overflowAnchor;
    var scrollFrame;
    var restoreFrame;
    covers.forEach(function (cover) {
      cover.addEventListener('click', function () {
        cancelAnimationFrame(scrollFrame);
        cancelAnimationFrame(restoreFrame);
        // Prevent layout changes from anchoring the viewport to the page footer.
        root.style.overflowAnchor = 'none';
        window.scrollTo({ top: window.scrollY, behavior: 'instant' });
        var expand = cover.getAttribute('aria-expanded') !== 'true';
        covers.forEach(function (button) {
          var selected = button === cover && expand;
          button.setAttribute('aria-expanded', String(selected));
          document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
        });
        scrollFrame = requestAnimationFrame(function () {
          if (expand) {
            var panel = document.getElementById(cover.getAttribute('aria-controls'));
            var masthead = document.querySelector('.masthead');
            var offset = (masthead ? masthead.getBoundingClientRect().height : 0) + 16;
            window.scrollTo({
              top: Math.max(0, window.scrollY + panel.getBoundingClientRect().top - offset),
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
            });
          }
          restoreFrame = requestAnimationFrame(function () {
            root.style.overflowAnchor = originalAnchor;
          });
        });
      });
    });
  });

  document.querySelectorAll('[data-image-preview]').forEach(function (item) {
    item.addEventListener('click', function () { openPreview(item); });
  });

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
