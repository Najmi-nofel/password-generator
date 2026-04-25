// buat ascii char
const asciNum = [];
for (let i = 33; i < 127; i++) {
  asciNum.push(i);
}

const ascii = String.fromCharCode(...asciNum);
const uper = String.fromCharCode(...asciNum.slice(32, 58));
const lower = String.fromCharCode(...asciNum.slice(64, 90));
const num = String.fromCharCode(...asciNum.slice(15, 25));
const special = (() => {
  const char = [];
  for (let asci of ascii) {
    if (!uper.includes(asci) && !lower.includes(asci) && !num.includes(asci)) {
      char.push(asci);
    }
  }
  return char.join("");
})();

// DOM
const numLength = document.querySelector("#range-num");
const rangeEl = document.querySelector("#range");
const uperEl = document.querySelector("#uper-check");
const lowerEl = document.querySelector("#lower-check");
const numEl = document.querySelector("#num-check");
const specialEl = document.querySelector("#special-check");
const generateBtn = document.querySelector("button");
const pass1 = document.querySelector(".password");

rangeEl.addEventListener("input", function () {
  numLength.textContent = this.value;
});

// buat fungsi password
function secureRandom(value) {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return arr[0] % value;
}

function password(length) {
  const passwordArr = [];

  if (
    !uperEl.checked &&
    !lowerEl.checked &&
    !numEl.checked &&
    !specialEl.checked
  ) {
    return "Please choose atleast one element.";
  } else if (length <= 100 && length >= 5) {
    for (let i = 0; i < length; i++) {
      let result = "";

      if (uperEl.checked) {
        result += uper;
      }

      if (lowerEl.checked) {
        result += lower;
      }

      if (numEl.checked) {
        result += num;
      }

      if (specialEl.checked) {
        result += special;
      }

      passwordArr.push(result[secureRandom(result.length)]);
    }
  } else {
    return "Out of range!";
  }

  return passwordArr.join("");
}

generateBtn.addEventListener("click", function () {
  pass1.textContent = password(+rangeEl.value);
});
