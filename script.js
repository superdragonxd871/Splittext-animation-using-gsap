 // use a script tag or an external JS file
 document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(SplitText)
  // gsap code here!

  let split = SplitText.create(".para",{
    type:"chars , words , lines ",
    mask:"lines",
  });

  gsap.from(split.chars,{
    y:400,
    duration:1,
    stagger:0.5,
  })
 });

