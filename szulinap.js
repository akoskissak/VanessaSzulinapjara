document.addEventListener("DOMContentLoaded", function () {
  // Your onload logic
  
  // Function to toggle flower animation
  window.toggleFlower = function () {
    var flowerContainer = document.getElementById("flowerContainer");

    var buttonContainer = document.querySelector('.button-container');

    flowerContainer.classList.toggle("hidden");

    buttonContainer.classList.add("slide-to-top");


    // You can also add additional logic or function calls here to start the animation
    if (!flowerContainer.classList.contains("hidden")) {
      setTimeout(() => {
        document.getElementById("vanessaText").classList.add("show");
        document.getElementById("akosText").classList.add("show");
      }, 3000); // Matches button slide animation time
      startAnimation();
    } else {
      // Add any additional code to stop or reset the animation here
      stopAnimation();
    }
  };

  // Function to start the animation
  function startAnimation() {
    const c = setTimeout(() => {
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
    }, 1000);

  }

  // Function to stop or reset the animation
  function stopAnimation() {
  }
});
