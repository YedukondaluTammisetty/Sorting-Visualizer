let array = [];

function generateBars() {
  array = [];
  const container = document.getElementById("bars-container");
  container.innerHTML = "";

  for (let i = 0; i < 30; i++) {
    const value = Math.floor(Math.random() * 250) + 20;
    array.push(value);

    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = `${value}px`;
    container.appendChild(bar);
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function startSort() {
  const algorithm = document.getElementById("algorithm").value;
  if (algorithm === "bubble") {
    await bubbleSort();
  } else if (algorithm === "quick") {
    await quickSort(0, array.length - 1);
    markSorted();
  } else if (algorithm === "merge") {
    await mergeSort(0, array.length - 1);
    markSorted();
  }
}

function markSorted() {
  const bars = document.getElementsByClassName("bar");
  for (let i = 0; i < bars.length; i++) {
    bars[i].style.backgroundColor = "green";
  }
}

// Bubble Sort
async function bubbleSort() {
  const bars = document.getElementsByClassName("bar");
  for (let i = 0; i < array.length - 1; i++) {
    for (let j = 0; j < array.length - i - 1; j++) {
      bars[j].style.backgroundColor = "red";
      bars[j + 1].style.backgroundColor = "red";

      await sleep(100);

      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        bars[j].style.height = `${array[j]}px`;
        bars[j + 1].style.height = `${array[j + 1]}px`;
      }

      bars[j].style.backgroundColor = "teal";
      bars[j + 1].style.backgroundColor = "teal";
    }
  }
}

// Quick Sort
async function quickSort(low, high) {
  if (low < high) {
    const pi = await partition(low, high);
    await quickSort(low, pi - 1);
    await quickSort(pi + 1, high);
  }
}

async function partition(low, high) {
  const bars = document.getElementsByClassName("bar");
  let pivot = array[high];
  bars[high].style.backgroundColor = "orange";

  let i = low - 1;
  for (let j = low; j < high; j++) {
    bars[j].style.backgroundColor = "red";
    await sleep(100);

    if (array[j] < pivot) {
      i++;
      [array[i], array[j]] = [array[j], array[i]];
      bars[i].style.height = `${array[i]}px`;
      bars[j].style.height = `${array[j]}px`;
    }
    bars[j].style.backgroundColor = "teal";
  }

  [array[i + 1], array[high]] = [array[high], array[i + 1]];
  bars[i + 1].style.height = `${array[i + 1]}px`;
  bars[high].style.height = `${array[high]}px`;

  bars[high].style.backgroundColor = "teal";
  return i + 1;
}

// Merge Sort
async function mergeSort(l, r) {
  if (l < r) {
    const mid = Math.floor((l + r) / 2);
    await mergeSort(l, mid);
    await mergeSort(mid + 1, r);
    await merge(l, mid, r);
  }
}

async function merge(l, m, r) {
  const bars = document.getElementsByClassName("bar");

  const left = array.slice(l, m + 1);
  const right = array.slice(m + 1, r + 1);

  let i = 0, j = 0, k = l;

  while (i < left.length && j < right.length) {
    bars[k].style.backgroundColor = "red";
    await sleep(100);

    if (left[i] <= right[j]) {
      array[k] = left[i];
      i++;
    } else {
      array[k] = right[j];
      j++;
    }

    bars[k].style.height = `${array[k]}px`;
    bars[k].style.backgroundColor = "teal";
    k++;
  }

  while (i < left.length) {
    bars[k].style.backgroundColor = "red";
    await sleep(100);

    array[k] = left[i];
    bars[k].style.height = `${array[k]}px`;
    bars[k].style.backgroundColor = "teal";
    i++;
    k++;
  }

  while (j < right.length) {
    bars[k].style.backgroundColor = "red";
    await sleep(100);

    array[k] = right[j];
    bars[k].style.height = `${array[k]}px`;
    bars[k].style.backgroundColor = "teal";
    j++;
    k++;
  }
}

window.onload = generateBars;
