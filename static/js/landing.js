// "See how it works" video modal on the landing page.
(function () {
    var trigger = document.getElementById("lp-video-trigger");
    var modal = document.getElementById("lp-video-modal");
    if (!trigger || !modal) return;

    var closeButton = modal.querySelector(".lp-modal-close");
    var holder = modal.querySelector(".lp-modal-video");
    var pressedOnBackdrop = false;

    // The iframe is created on open, so nothing loads from YouTube before then.
    // A fresh element each time also avoids adding browser history entries.
    function loadVideo() {
        var frame = document.createElement("iframe");
        frame.title = "Spendly video: how it works";
        frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        frame.allowFullscreen = true;
        frame.referrerPolicy = "strict-origin-when-cross-origin";
        frame.src = modal.dataset.videoUrl;
        holder.replaceChildren(frame);
    }

    // Removing the iframe discards its src and stops playback.
    function unloadVideo() {
        holder.replaceChildren();
    }

    // showModal() makes the rest of the page inert and handles Escape.
    trigger.addEventListener("click", function () {
        loadVideo();
        modal.showModal();
        closeButton.focus();
    });

    closeButton.addEventListener("click", function () {
        modal.close();
    });

    // Clicks on the backdrop target the dialog itself. Checking where the press
    // started stops a drag that ends outside the panel from closing it.
    modal.addEventListener("pointerdown", function (event) {
        pressedOnBackdrop = event.target === modal;
    });

    modal.addEventListener("click", function (event) {
        if (pressedOnBackdrop && event.target === modal) modal.close();
    });

    // Fires however the dialog was closed: button, backdrop or Escape.
    modal.addEventListener("close", function () {
        unloadVideo();
        trigger.focus();
    });
})();
