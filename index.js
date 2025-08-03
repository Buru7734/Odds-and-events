const $app = document.querySelector("#app");
let numberBank = [];
const renderBank = () => {
  const bankDisplay = document.getElementById("bank-display");
  const oddsDisplay = document.getElementById("odds-display");
  const evensDisplay = document.getElementById("evens-display");
  // Clear previous displays
  bankDisplay.textContent = numberBank.join(", ");
  oddsDisplay.textContent = numberBank.filter((n) => n % 2 !== 0).join(", ");
  evensDisplay.textContent = numberBank.filter((n) => n % 2 === 0).join(", ");
};
const addNumber = (e) => {
  e.preventDefault();
  const action = e.submitter.value;
  const inputValue = Number(e.target.elements["numbers"].value);
  if (action === "add") {
    if (!isNaN(inputValue)) {
      numberBank.push(inputValue);
      renderBank();
    }
  } else if (action === "sort1") {
    if (numberBank.length > 1) {
      const last = numberBank.pop();
      let inserted = false;
      for (let i = 0; i < numberBank.length; i++) {
        if (last < numberBank[i]) {
          numberBank.splice(i, 0, last);
          inserted = true;
          break;
        }
      }
      if (!inserted) numberBank.push(last);
      renderBank();
    }
  } else if (action === "sortall") {
    numberBank.sort((a, b) => a - b);
    renderBank();
  }
  e.target.reset();
};
const start = () => {
  const $h1 = document.createElement("h1");
  $h1.textContent = "Odds and Events";
  $app.append($h1);
  const $form = document.createElement("form");
  $form.style.display = "flex";
  $form.style.flexDirection = "column";
  $form.style.gap = "10px";
  $form.innerHTML = `
<style>
.input-like {
padding: 8px;
border: 1px solid #ccc;
border-radius: 4px;
font-family: inherit;
font-size: 1rem;
background-color: #fff;
width: 20%;
min-height: 38px;
box-sizing: border-box;
white-space: nowrap;
overflow-x: auto;
}
</style>
    <div class="form-group">
    <label for="bank-input">Add a number to the bank</label>
    <input type="number" class="form-control" id="bank-input" name="numbers">
    </div>
    <div>
    <button type="submit" name="action" value="add" class="btn btn-primary">Add Number</button>
    <button type="submit" name="action" value="sort1" class="btn btn-primary">Sort 1</button>
    <button type="submit" name="action" value="sortall" class="btn btn-primary">Sort All</button>
    </div>
    <div>
    <h2>Bank</h2>
    <div class="input-like" class="form-control" id="bank-display"></div>
    <h2>Odds</h2>
    <div class="input-like" class="form-control" id="odds-display"></div>
    <h2>Evens</h2>
    <div class="input-like" class="form-control" id="evens-display"></div>
    </div>
`;
  $form.addEventListener("submit", addNumber);
  $app.append($form);
};
start();
