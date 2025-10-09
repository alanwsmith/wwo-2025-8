function initStyles() {
  const newStyles = new CSSStyleSheet();
  let parts = [];
  parts.push(`
.box {
 padding: 30px;
}

.inactive {
  top: -20rem;
}

.speed {
  background-color: red;
  transition: top 1200ms ease-in;
  z-index: 1000;
}

.active {
  top: 20rem;
  left: 5rem;
}
`);

  const combined = parts.join("\n");
  // console.log(combined);
  newStyles.replaceSync(combined);
  document.adoptedStyleSheets.push(newStyles);
}

function randMinusItem(array, item) {
  const index = array.indexOf(item);
  const items = index > -1 ? array.toSpliced(index, 1) : array;
  return items[
    Math.floor(Math.random() * items.length)
  ];
}

/*
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

*/
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function setProp(key, value) {
  document.documentElement.style.setProperty(key, value);
}

window.PageContent = class {
  async bittyInit() {
    initStyles();
    this.boxes = [...Array(8)].map((_, index) => {
      return document.querySelector(`.box-${index}`);
    });
    this.boxes.forEach((box) => {
      box.classList.add(`inactive`);
    });
    this.moving = [this.boxes[0]];
    document.documentElement.style.setProperty("--load-hider", "visible");
    await sleep(100);
    this.tickUpdate();
  }

  async tickUpdate() {
    this.moving[1] = this.moving[0];
    this.moving[0] = randMinusItem(this.boxes, this.moving[0]);
    this.moving[1].classList.remove("speed");
    this.moving[0].classList.add("speed");
    await sleep(100);
    this.moving[0].classList.add("active");
    await sleep(1600);
    this.moving[1].classList.remove("active");

    await sleep(1800);
    this.tickUpdate();

    // this.pointers[1] = this.pointers[0];
    // this.pointers[0] = randMinusItem(this.boxes, this.pointers[0]);
    // this.boxes.forEach((box) => {
    // });

    // setProp(`${this.pointers[0]}-top`, "8rem");
    // setProp(`--box-${this.pointers[0]}-left`, "10rem");
    // setProp(`--box-${this.currentBox}-width`, "10rem");
  }

  // console.log(this.pointers);
  // setProp(`--box-${this.currentBox}-top`, "8rem");
  // setProp(`--box-${this.currentBox}-left`, "10rem");
  // setProp(`--box-${this.currentBox}-width`, "10rem");
  // console.log(this.currentBox);
  // console.log("ticking update");
  // this.api.forward(null, "update");

  // prep(_event, el) {
  //   const num = parseInt(el.dataset.num, 10);
  //   if (num === this.pointers[1]) {
  //     setProp(`--box-${this.pointers[1]}-top`, "28rem");
  //   } else {
  //     console.log(`${num} - ${this.pointers[1]}`);
  //     // setProp(`--box-${this.pointers[1]}-top`, "40rem");
  //   }
  // }
};
