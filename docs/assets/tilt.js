(function () {
  var MAX_DEG = 7;

  function attach(el) {
    var frame = null;

    el.addEventListener("mousemove", function (e) {
      var rect = el.getBoundingClientRect();
      var px = (e.clientX - rect.left) / rect.width;
      var py = (e.clientY - rect.top) / rect.height;
      var rotateY = (px - 0.5) * MAX_DEG * 2;
      var rotateX = (0.5 - py) * MAX_DEG * 2;

      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(function () {
        el.style.transform =
          "perspective(900px) rotateX(" + rotateX.toFixed(2) + "deg) rotateY(" +
          rotateY.toFixed(2) + "deg) translateZ(0)";
      });
    });

    el.addEventListener("mouseleave", function () {
      if (frame) cancelAnimationFrame(frame);
      el.style.transform = "";
    });
  }

  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.querySelectorAll(".tilt").forEach(attach);
})();
