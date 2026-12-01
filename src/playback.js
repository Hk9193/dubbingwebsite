// YouTube embeds need their API pause callback. Native videos can be paused directly.
let activeEmbed = null;

export function activateVideo(element, pauseEmbed = null) {
  const previous = activeEmbed;
  activeEmbed = pauseEmbed;
  if (previous && previous !== pauseEmbed) previous();
  for (const video of document.querySelectorAll("video, audio")) {
    if (video !== element && !video.paused) video.pause();
  }
}

export function releaseEmbed(pauseEmbed) {
  if (activeEmbed === pauseEmbed) activeEmbed = null;
}
