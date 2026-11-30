
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playSound(frequency, duration, volume) {
    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(volume, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + duration
    );

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
}

function hoverSound() {
    playSound(700, 0.06, 0.025);
}

function clickSound() {
    playSound(450, 0.12, 0.04);
}

document.addEventListener("mouseover", event => {
    const element = event.target.closest("button, a");

    if (element && !element.dataset.hovered) {
        element.dataset.hovered = "true";
        hoverSound();
    }
});

document.addEventListener("mouseout", event => {
    const element = event.target.closest("button, a");

    if (element && !element.contains(event.relatedTarget)) {
        delete element.dataset.hovered;
    }
});

document.addEventListener("click", event => {
    const link = event.target.closest("a");

    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
        if (event.target.closest("button")) clickSound();
        return;
    }

    const url = new URL(link.href, window.location.href);

    if (
        url.origin !== window.location.origin ||
        link.target === "_blank" ||
        link.hasAttribute("download") ||
        url.hash && url.pathname === window.location.pathname
    ) {
        clickSound();
        return;
    }

    event.preventDefault();
    clickSound();

    setTimeout(() => {
        window.location.href = link.href;
    }, 150);
});
