// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function () {
  // Get the CTA button and main model elements
  const ctaButton = document.querySelector(".cta-button");
  const mainModel = document.querySelector(".main-model");

  // Add click event listener to the CTA button
  ctaButton.addEventListener("click", function () {
    // Change the src attribute to linen-chair
    mainModel.setAttribute("src", "assets/linen-chair.glb");
  });
});

