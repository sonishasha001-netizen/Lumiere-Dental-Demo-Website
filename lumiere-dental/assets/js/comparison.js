(function () {
  var containers = document.querySelectorAll('[data-comparison]');
  if (!containers.length) return;

  containers.forEach(function (container) {
    var beforeLayer = container.querySelector('.comparison-before');
    var divider = container.querySelector('.comparison-divider');
    var handle = container.querySelector('.comparison-handle');
    if (!beforeLayer || !divider || !handle) return;

    var position = 50;
    var dragging = false;

    function updatePosition(pct) {
      position = Math.max(4, Math.min(96, pct));
      var rightInset = (100 - position).toFixed(2) + '%';
      beforeLayer.style.clipPath = 'inset(0 ' + rightInset + ' 0 0)';
      divider.style.left = position.toFixed(2) + '%';
      handle.style.left = position.toFixed(2) + '%';
      handle.setAttribute('aria-valuenow', String(Math.round(position)));
    }

    function pointerMove(clientX) {
      var rect = container.getBoundingClientRect();
      if (!rect.width) return;
      var pct = ((clientX - rect.left) / rect.width) * 100;
      updatePosition(pct);
    }

    container.addEventListener('pointerdown', function (e) {
      dragging = true;
      if (container.setPointerCapture) {
        try { container.setPointerCapture(e.pointerId); } catch (err) {}
      }
      pointerMove(e.clientX);
    });

    container.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      pointerMove(e.clientX);
    });

    function stopDrag(e) {
      if (!dragging) return;
      dragging = false;
      if (container.releasePointerCapture) {
        try { container.releasePointerCapture(e.pointerId); } catch (err) {}
      }
    }

    container.addEventListener('pointerup', stopDrag);
    container.addEventListener('pointercancel', stopDrag);

    handle.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        updatePosition(position - 4);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        updatePosition(position + 4);
      }
    });

    updatePosition(50);
  });
})();
