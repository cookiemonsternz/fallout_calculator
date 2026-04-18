class NumInput {
    constructor(id, min, max, _default) {
        this.id = id
        this.min = min
        this.max = max
        this._default = _default
        this.numStart
        this._mousemove
        this._mouseup
    }
}

var numInputs = [
    new NumInput("hours-num-input", 0, 250, 60),
    new NumInput("spending-num-input", 0, 300, 150)
]

// var max = 100;
// var _default = 0;
// var numInput = document.getElementById('frame-num-input');
// numInput.value = _default;

var mouseNumStartPosition = {};
// var numStart;

function mousedownNum(e) {
  mouseNumStartPosition.y = e.pageY;
  var element = document.getElementById(this.id);
  this.numStart = parseInt(element.value);
  this.numStart = isNaN(this.numStart) ? 0 : this.numStart;

  this._mousemove = mousemoveNum.bind(this);
  this._mouseup = mouseupNum.bind(this);

  // add listeners for mousemove, mouseup
  window.addEventListener("mousemove", this._mousemove);
  window.addEventListener("mouseup", this._mouseup);
}

function mousemoveNum(e) {
  var diff = mouseNumStartPosition.y - e.pageY;
  var newLeft = this.numStart + diff;
  newLeft = newLeft > this.max ? this.max : newLeft;
  newLeft = newLeft < 0 ? 0 : newLeft;
  var element = document.getElementById(this.id)
  element.value = Math.max(this.min, newLeft);

  computeValues()
}

function mouseupNum(e) {
  window.removeEventListener("mousemove", this._mousemove);
  window.removeEventListener("mouseup", this._mouseup);
}

// numInput.addEventListener("mousedown", mousedownNum);

for (numInput of numInputs) {
    var element = document.getElementById(numInput.id)
    element.addEventListener("mousedown", mousedownNum.bind(numInput))
}

function numInputChange(event) {
  var targetId = event.target.id
  var numInput = numInputs.find((value) => value.id == targetId)
  var value = event.target.value;
  if (value > numInput.max) {
    event.target.value = numInput.max
  } else if (value < numInput.min) {
    event.target.value = numInput.min
  }

  computeValues()
}

function computeValues() {
    var hours = document.getElementById("hours-num-input").value
    var koiElement = document.getElementById("koi-text")
    koiElement.innerHTML = "You would have " + (hours * 7).toPrecision(4).toString() + " Koi, or " + (hours * 5).toPrecision(4).toString() +  " USD for project parts."
    numInputs[1].max = Math.round(hours * 5)
    var value = document.getElementById(numInputs[1].id).value;
    if (value > numInputs[1].max) {
        document.getElementById(numInputs[1].id).value = numInputs[1].max
    }
    var spent = document.getElementById("spending-num-input").value
    var moneyElement = document.getElementById("money-text")
    moneyElement.innerHTML = "You would have " + ((8.5/7) * ((hours * 7) - (spent * 7/5))).toPrecision(4).toString() + " USD left for travel stipends."
}

computeValues()
