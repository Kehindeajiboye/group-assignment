const videoContainers = document.querySelectorAll('.video-container');

videoContainers.forEach((videoContainer) => {
    videoContainer.addEventListener('mouseover', () => {
        videoContainer.querySelector('video').play();
        videoContainer.querySelector(".vc-overlay").style.display = "none";
    })
    videoContainer.addEventListener('mouseout', () => {
        videoContainer.querySelector('video').pause();
        videoContainer.querySelector(".vc-overlay").style.display = "flex";
    })

    videoContainer.addEventListener("click", () => {
        videoContainer.querySelector("video").pause();
    })
})