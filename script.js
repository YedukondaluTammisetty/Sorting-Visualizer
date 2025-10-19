const container = document.getElementById("bars-container");
let array = [];

function generateBars(num = 30) {
  container.innerHTML = "";
  array = [];
  for (let i = 0; i < num; i++) {
    const value = Math.floor(Math.random() * 300) + 10;
    array.push(value);
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = `${value}px`;
    container.appendChild(bar);
  }
}

async function startSort() {
  const algorithm = document.getElementById("algorithm").value;
  switch (algorithm) {
    case "bubble":
      await bubbleSort();
      break;
    case "selection":
      await selectionSort();
      break;
    case "insertion":
      await insertionSort();
      break;
    case "merge":
      await mergeSortWrapper();
      break;
    case "quick":
      await quickSortWrapper();
      break;
  }
}

// Utility delay
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// 🫧 Bubble Sort
async function bubbleSort() {
  const bars = document.querySelectorAll(".bar");
  for (let i = 0; i < array.length - 1; i++) {
    for (let j = 0; j < array.length - i - 1; j++) {
      bars[j].style.background = "red";
      bars[j + 1].style.background = "red";
      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        bars[j].style.height = `${array[j]}px`;
        bars[j + 1].style.height = `${array[j + 1]}px`;
      }
      await sleep(50);
      bars[j].style.background = "#00bcd4";
      bars[j + 1].style.background = "#00bcd4";
    }
  }
}

// 🔹 Selection Sort
async function selectionSort() {
  const bars = document.querySelectorAll(".bar");
  for (let i = 0; i < array.length; i++) {
    let minIndex = i;
    bars[i].style.background = "yellow";
    for (let j = i + 1; j < array.length; j++) {
      bars[j].style.background = "red";
      if (array[j] < array[minIndex]) minIndex = j;
      await sleep(50);
      bars[j].style.background = "#00bcd4";
    }
    [array[i], array[minIndex]] = [array[minIndex], array[i]];
    bars[i].style.height = `${array[i]}px`;
    bars[minIndex].style.height = `${array[minIndex]}px`;
    bars[i].style.background = "green";
  }
}

// 🔸 Insertion Sort
async function insertionSort() {
  const bars = document.querySelectorAll(".bar");
  for (let i = 1; i < array.length; i++) {
    let key = array[i];
    let j = i - 1;
    bars[i].style.background = "red";
    while (j >= 0 && array[j] > key) {
      array[j + 1] = array[j];
      bars[j + 1].style.height = `${array[j]}px`;
      j--;
      await sleep(50);
    }
    array[j + 1] = key;
    bars[j + 1].style.height = `${key}px`;
    bars[i].style.background = "green";
  }
}

// 🧩 Merge Sort
async function mergeSortWrapper() {
  await mergeSort(array, 0, array.length - 1);
}

async function mergeSort(arr, left, right) {
  if (left >= right) return;
  const mid = Math.floor((left + right) / 2);
  await mergeSort(arr, left, mid);
  await mergeSort(arr, mid + 1, right);
  await merge(arr, left, mid, right);
}

async function merge(arr, left, mid, right) {
  const bars = document.querySelectorAll(".bar");
  const leftPart = arr.slice(left, mid + 1);
  const rightPart = arr.slice(mid + 1, right + 1);
  let i = 0, j = 0, k = left;
  while (i < leftPart.length && j < rightPart.length) {
    bars[k].style.background = "red";
    await sleep(50);
    if (leftPart[i] <= rightPart[j]) {
      arr[k] = leftPart[i++];
    } else {
      arr[k] = rightPart[j++];
    }
    bars[k].style.height = `${arr[k]}px`;
    bars[k].style.background = "#00bcd4";
    k++;
  }
  while (i < leftPart.length) {
    arr[k] = leftPart[i++];
    bars[k].style.height = `${arr[k]}px`;
    await sleep(30);
    k++;
  }
  while (j < rightPart.length) {
    arr[k] = rightPart[j++];
    bars[k].style.height = `${arr[k]}px`;
    await sleep(30);
    k++;
  }
}

// ⚡ Quick Sort
async function quickSortWrapper() {
  await quickSort(array, 0, array.length - 1);
}

async function quickSort(arr, low, high) {
  if (low < high) {
    let pi = await partition(arr, low, high);
    await quickSort(arr, low, pi - 1);
    await quickSort(arr, pi + 1, high);
  }
}

async function partition(arr, low, high) {
  const bars = document.querySelectorAll(".bar");
  let pivot = arr[high];
  bars[high].style.background = "yellow";
  let i = low - 1;
  for (let j = low; j < high; j++) {
    bars[j].style.background = "red";
    await sleep(50);
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
      bars[i].style.height = `${arr[i]}px`;
      bars[j].style.height = `${arr[j]}px`;
    }
    bars[j].style.background = "#00bcd4";
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  bars[i + 1].style.height = `${arr[i + 1]}px`;
  bars[high].style.height = `${arr[high]}px`;
  bars[high].style.background = "#00bcd4";
  return i + 1;
}

// Generate bars initially
generateBars();
