//import anime from './anime.min.js';

// HELPER FUNCTIONS
function checkIfObjectsLoaded() {
  const objs = document.getElementsByTagName("object");
  let objsLeft = objs.length;
  for (const obj of objs) {
    obj.addEventListener('load', () => {
      objsLeft--;
      console.log(objsLeft + " objects left");
      if (objsLeft === 0) startAnimation();
    });
  }
}

function getPathsFromObject(obj) {
  return Array.from(obj.contentDocument.querySelectorAll('.line'));
}

function getMotionPathFromObj(path, obj){
  //todo : automate motion path loading 
}


// ANIMATION DEFINITIONS
function animatePath00() {

// classes (with all objects)
const svg00                = document.querySelector("#drawing00");

// ids (use with special animations like motion)
const p00_megaphone        = svg00.contentDocument.querySelector("#path00-megaphone");
const p00_girl_body        = svg00.contentDocument.querySelector("#path00-girl-body");
const p00_megaphone_motion = svg00.contentDocument.querySelector("#path00-megaphone-motion");
const txt   = document.getElementById("description00")
const obj   = getPathsFromObject(svg00);

console.log("animating objects:");
console.log({txt});
console.log({obj});

var animate_p00_megaphone_motion = anime.path(p00_megaphone_motion);

var animation = anime.timeline({
})
.add({
    targets: 'body',
    //backgroundColor: '#fcba03', // Change the background color
    // backgroundColor: '#ffd86e', // Change the background color
    // backgroundColor: '#ffc875', // Change the background color
    // backgroundColor: '#fc9862', // Change the background color
    // easing: 'linear', // Use a linear animation
    // duration: 500, // The animation will last for 2 seconds
  })
.add({
  targets: txt, 
  opacity: [0, 1],
  easing: 'easeInOutQuad',
  duration: 400,
}, 0)
.add({
  targets: obj, 
  strokeDashoffset: [1, 0],
  easing: 'easeInOutQuad',
  duration: 1000,
})
.add({
  targets: obj,
  fillOpacity: '1',
  easing: 'easeInOutQuad',
  duration: 1000,
}, '-=300')
.add({
  targets: p00_megaphone,
  rotate: animate_p00_megaphone_motion('angle'),
  translateX: animate_p00_megaphone_motion('x'),
  translateY: animate_p00_megaphone_motion('y'),
  easing: 'linear',
  duration: 500,
}, '-=1000');

console.log("megaphone animation done");
}

function animatePath01() {
// classes (with all objects)
const svg01                = document.querySelector("#drawing01");

// ids (use with special animations like motion)
//const p00_megaphone        = svg00.contentDocument.querySelector("#path00-megaphone");
//const p00_megaphone_motion = svg00.contentDocument.querySelector("#path00-megaphone-motion");
const txt   = document.getElementById("description01")
const obj   = getPathsFromObject(svg01);

console.log("animating object: ");
console.log({txt});
console.log({obj});

//var animate_p00_megaphone_motion = anime.path(p00_megaphone_motion);

var animation = anime.timeline({
})
.add({
    targets: 'body',
    // backgroundColor: '#fcba03', // Change the background color
    // backgroundColor: '#ffd86e', // Change the background color
    // backgroundColor: '#ffc875', // Change the background color
    // backgroundColor: '#e0fc62', // Change the background color
    // backgroundColor: '#fc9862', // Change the background color
    // easing: 'linear', // Use a linear animation
    // duration: 500, // The animation will last for 2 seconds
  })
.add({
  targets: txt, 
  opacity: [0, 1],
  easing: 'easeInOutQuad',
  duration: 400,
}, 0)
.add({
  targets: obj,
  strokeDashoffset: [1, 0],
  easing: 'easeInOutQuad',
  duration: 1200,
})
.add({
  targets: obj,
  fillOpacity: 1,
  easing: 'easeInOutQuad',
  duration: 1800,
}, '-=300');
}


function animatePath02() {
// classes (with all objects)
// const svg01                = document.querySelector("#drawing01");
const svg02                = document.querySelector("#drawing02");

// ids (use with special animations like motion)
const txt   = document.getElementById("description02")
const obj   = getPathsFromObject(svg02);

console.log("animating object: ");
console.log({txt});
console.log({obj});

var animation = anime.timeline({
})
.add({
    targets: 'body',
    // backgroundColor: '#fcba03', // Change the background color
    // backgroundColor: '#ffd86e', // Change the background color
    // backgroundColor: '#e0fc62', // Change the background color
    // backgroundColor: '#fc9862', // Change the background color
    easing: 'linear', // Use a linear animation
    duration: 500, // The animation will last for 2 seconds
  })
// .add({
  // targets: txt, 
  // opacity: [0, 1],
  /// easing: 'easeInOutQuad',
  // duration: 400,
// }, 0)
.add({
  targets: obj,
  strokeDashoffset: [1, 0],
  easing: 'easeInOutQuad',
  duration: 1000,
})
.add({
  targets: obj,
  fillOpacity: 1,
  easing: 'easeInOutQuad',
  duration: 1000,
}, '-=300');
}

function animatePath03() {
// classes (with all objects)
// const svg01                = document.querySelector("#drawing01");

// ids (use with special animations like motion)
const txt   = document.getElementById("description03")
// const obj   = getPathsFromObject(svg01);

console.log("animating object: ");
console.log({txt});
// console.log({obj});

var animation = anime.timeline({
})
.add({
    targets: 'body',
    // backgroundColor: '#fcba03', // Change the background color
    // backgroundColor: '#ffd86e', // Change the background color
    // backgroundColor: '#ffc875', // Change the background color
    backgroundColor: '#fc9862', // Change the background color
    easing: 'linear', // Use a linear animation
    duration: 500, // The animation will last for 2 seconds
  })
.add({
  targets: txt, 
  opacity: [0, 1],
  easing: 'easeInOutQuad',
  duration: 400,
}, 0);
}

function animatePath04() {
// classes (with all objects)
// const svg01                = document.querySelector("#drawing01");
const svg03                = document.querySelector("#drawing03");

// ids (use with special animations like motion)
const txt   = document.getElementById("description04");
const lis   = document.getElementById("description04a");
const obj   = getPathsFromObject(svg03);

console.log("animating objects: ");
console.log({txt});
console.log({lis});
console.log({obj});

var animation = anime.timeline({
})
.add({
    targets: 'body',
    // backgroundColor: '#fcba03', // Change the background color
    // backgroundColor: '#ffd86e', // Change the background color
    // backgroundColor: '#ffc875', // Change the background color
    // backgroundColor: '#f786ad', // Change the background color
    backgroundColor: '#ffffff', // Change the background color
    easing: 'linear', // Use a linear animation
    duration: 500, // The animation will last for 2 seconds
  })
.add({
  targets: [txt, lis], 
  opacity: [0, 1],
  easing: 'easeInOutQuad',
  duration: 400,
}, 0)
.add({
  targets: obj,
  strokeDashoffset: [1, 0],
  easing: 'easeInOutQuad',
  duration: 1000,
})
.add({
  targets: obj,
  fillOpacity: 1,
  easing: 'easeInOutQuad',
  duration: 1000,
}, '-=300');
}

function animatePath05() {
// classes (with all objects)
const svg03                = document.querySelector("#drawing03");

// ids (use with special animations like motion)
const txt   = document.getElementById("description05")
const obj   = getPathsFromObject(svg03);

console.log("animating object: ");
console.log({txt});
console.log({obj});

var animation = anime.timeline({
})
.add({
  targets: txt, 
  opacity: [0, 1],
  easing: 'easeInOutQuad',
  duration: 400,
})
.add({
  targets: obj,
  strokeDashoffset: [1, 0],
  easing: 'easeInOutQuad',
  duration: 1000,
})
.add({
  targets: obj,
  fillOpacity: 1,
  easing: 'easeInOutQuad',
  duration: 1000,
}, '-=300');
}



// INTERSECTION OBSERVER

// LIST ALL ANIMATIONS
const svg00                = document.querySelector("#drawing00");
const svg01                = document.querySelector("#drawing01");
const svg02                = document.querySelector("#drawing02");
//const svg03                = document.querySelector("#drawing03");
const container03          = document.querySelector("#container03");
const container04          = document.querySelector("#container04");
const container05          = document.querySelector("#container05");

function startAnimation() {
const options = {
//  root: null,
  rootMargin: "0% 10000% 0% 0%",
  threshold: 0.9
};
const intersectionCallback = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      console.log("Hey, I'm intersecting: ");
      console.log(entry);
      startAnimationWith(entry);
      observer.unobserve(entry.target);
    }
  });
}

const observer = new IntersectionObserver(intersectionCallback, options);
observer.observe(svg00);
observer.observe(svg01);
observer.observe(svg02);
//observer.observe(svg03);
observer.observe(container03);
observer.observe(container04);
observer.observe(container05);
}

function startAnimationWith(drawing) {
  objName = drawing.target.id;
  console.log("drawing: ");
  console.log(objName);
  if      (objName == "drawing00")   {animatePath00(); }
  else if (objName == "drawing01")   {animatePath01();}
  else if (objName == "drawing02")   {animatePath02();}
  //else if (objName == "drawing03")   {animatePath03();}
  else if (objName == "container03") {animatePath03();}
  else if (objName == "container04") {animatePath04();}
  else if (objName == "container05") {animatePath05();}
}


// MAIN THREAD
console.log("ready to check loaded objects");
checkIfObjectsLoaded();

