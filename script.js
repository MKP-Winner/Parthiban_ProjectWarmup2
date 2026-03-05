function describeRoom(roomName) {
  switch (roomName.toLowerCase()) {
    case "foyer":
      return "The foyer stretches before you, its cracked marble floor strewn with dead leaves blown in through a broken transom.";
    case "hallway":
      return "The hallway runs deeper into shadow, its wallpaper peeling in long tongues that reveal dark water stains beneath.";
    case "kitchen":
      return "The kitchen reeks of rot and rust, its cabinets hanging open like silent screams, shelves bare except for a single tarnished spoon.";
    case "library":
      return "The library is unnervingly still, its shelves half-collapsed, waterlogged books fused into solid, unreadable bricks of paper.";
    case "bedroom":
      return "The bedroom holds the ghost of a life abandoned mid-moment — a bed still made, a glass still on the nightstand, long since gone dry.";
    case "attic":
      return "The attic is a cathedral of dust, its beams webbed with decades of cobwebs, and something in the far corner seems to have been dragged, repeatedly.";
    default:
      return `The ${roomName} offers nothing but silence and the slow creep of dread.`;
  }
}

console.log("=== Part 1: describeRoom tests ===");
console.log(describeRoom("foyer"));
console.log(describeRoom("kitchen"));
console.log(describeRoom("attic"));
console.log(describeRoom("basement")); 

const exampleNode = {
  title:   "The Front Entrance",
  image:   "images/entrance.jpg",
  text:    "You stand before the sagging front door of the old Harrow estate. Paint has long since blistered and fallen away, leaving bare grey wood. A rusted knocker shaped like a hand stares back at you. The door is slightly ajar, and from somewhere inside comes the faint smell of damp earth.",
  choices: ["Step inside", "Circle around to the back", "Leave while you still can"]
};

console.log("\n=== Part 2: exampleNode properties ===");
console.log("image:", exampleNode.image);
console.log("text:", exampleNode.text);
console.log("choices:", exampleNode.choices);
console.log("title:", exampleNode.title);


const storyNodes = [

  {
    title:   "The Front Entrance",
    image:   "images/entrance.jpg",
    text:    "You stand before the sagging front door of the old Harrow estate. Paint has long since blistered away, leaving bare grey wood. A rusted knocker shaped like a hand stares back at you. The door is slightly ajar, and from somewhere inside comes the faint smell of damp earth.",
    choices: ["Step inside", "Circle around to the back", "Leave while you still can"]
  },

  {
    title:   "The Main Hallway",
    image:   "images/hallway.jpg",
    text:    "The hallway is long and narrow, its once-grand runner rug now a sodden mat of mold. Portraits line the walls — every face in them has been scratched out. A grandfather clock at the far end has stopped, hands frozen at 3:17. Ahead, the hall splits left toward the kitchen and right toward the library.",
    choices: ["Go to the kitchen", "Go to the library", "Head upstairs"]
  },

  {
    title:   "The Kitchen",
    image:   "images/kitchen.jpg",
    text:    "The kitchen is a study in slow decay. Iron pots hang above a rusted range, swaying slightly despite the absence of any wind. Cupboard doors hang open, revealing empty shelves except for a row of unlabeled jars filled with something dark. A trapdoor in the floor is padlocked from the outside — which means something once had to be kept in.",
    choices: ["Examine the jars", "Try the trapdoor", "Return to the hallway"]
  },

  {
    title:   "The Upstairs Landing",
    image:   "images/landing.jpg",
    text:    "The staircase groans under every step, but holds. The upstairs landing opens onto a long corridor of closed doors. Moonlight slants through a cracked skylight, illuminating a child's rocking horse that moves, almost imperceptibly, back and forth. The air up here is colder than downstairs — much colder.",
    choices: ["Open the first door", "Open the door at the end of the hall", "Go back downstairs"]
  },

  {
    title:   "The Sealed Room",
    image:   "images/sealed.jpg",
    text:    "The room beyond the final door is empty. Completely, impossibly empty. The walls are bare plaster. The floor is bare stone. There is no window. There is no furniture. There is only a single word scratched into the far wall, over and over, floor to ceiling: STAY. The door swings shut behind you. You hear the lock click.",
    choices: []
  }

];

console.log("\n=== Part 3: storyNodes array ===");
console.log("Total nodes:", storyNodes.length);
storyNodes.forEach((node, i) => {
  console.log(`  Node ${i}: "${node.title}" — ${node.choices.length} choice(s)`);
});



function displayNode(index) {


  if (index < 0 || index >= storyNodes.length) {
    console.warn(`displayNode: index ${index} is out of range (0–${storyNodes.length - 1}).`);
    return;
  }

  const node = storyNodes[index];


  const imgEl      = document.getElementById("scene-image");
  const textEl     = document.getElementById("scene-text");
  const titleEl    = document.getElementById("node-title");
  const choicesEl  = document.getElementById("choices-container");


  imgEl.src = node.image;
  imgEl.alt = node.title || "Scene image";


  textEl.textContent = node.text;


  if (node.title) {
    titleEl.textContent = node.title;
    titleEl.classList.add("visible");
  } else {
    titleEl.textContent = "";
    titleEl.classList.remove("visible");
  }

  
  choicesEl.innerHTML = ""; 

  if (node.choices.length === 0) {
    const msg = document.createElement("p");
    msg.textContent = "There is no way forward.";
    msg.classList.add("no-exit");
    choicesEl.appendChild(msg);
  }

  console.log(`Displaying node ${index}: "${node.title}"`);
}



function logAllNodes() {
  console.log("\n=== logAllNodes ===");
  storyNodes.forEach((node, i) => {
    console.log(`Node ${i} — ${node.title}:`);
    console.log("  ", node.text);
  });
}




displayNode(0);