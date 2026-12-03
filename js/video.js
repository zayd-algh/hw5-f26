let video;

window.addEventListener("load", function () {
  console.log("Good job opening the window");
  video = document.querySelector("#player1");
  video.autoplay = false;
  video.loop = false;
  console.log("Autoplay is " + video.autoplay);
  console.log("Loop is " + video.loop);

  document.querySelector("#play").addEventListener("click", function () {
    console.log("Play Video");
    video.play();
    document.querySelector("#volume").innerHTML =
      document.querySelector("#slider").value + "%";
  });

  document.querySelector("#pause").addEventListener("click", function () {
    console.log("Pause Video");
    video.pause();
  });

  document.querySelector("#slower").addEventListener("click", function () {
    video.playbackRate = video.playbackRate * 0.9;
    console.log("Speed is " + video.playbackRate);
  });

  document.querySelector("#faster").addEventListener("click", function () {
    video.playbackRate = video.playbackRate / 0.9;
    console.log("Speed is " + video.playbackRate);
  });

  document.querySelector("#skip").addEventListener("click", function () {
    if (video.currentTime + 10 < video.duration) {
      video.currentTime = video.currentTime + 10;
    } else {
      video.currentTime = 0;
    }
    console.log("Current location is " + video.currentTime);
  });

  document.querySelector("#mute").addEventListener("click", function () {
    if (video.muted === false) {
      video.muted = true;
      document.querySelector("#mute").innerHTML = "Unmute";
    } else {
      video.muted = false;
      document.querySelector("#mute").innerHTML = "Mute";
    }
  });

  document.querySelector("#slider").addEventListener("input", function () {
    let sliderValue = document.querySelector("#slider").value;
    video.volume = sliderValue / 100;
    document.querySelector("#volume").innerHTML = sliderValue + "%";
  });

  document.querySelector("#vintage").addEventListener("click", function () {
    video.classList.add("oldSchool");
    console.log("Old School style added");
  });

  document.querySelector("#orig").addEventListener("click", function () {
    video.classList.remove("oldSchool");
    console.log("Original style restored");
  });
});
