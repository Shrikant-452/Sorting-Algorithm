let array = [];
let searchValue = 0; // Value to search for

// Function to generate array from user input
const generateArrayFromInput = () => {
  const input = document.getElementById("arrayInput").value;
  array = input
    .split(",")
    .map((item) => parseInt(item.trim(), 10))
    .filter((item) => !isNaN(item)); // Filter out invalid inputs
  displayArray();
};

// Function to display the array as bars with values below them
const displayArray = () => {
  const container = document.getElementById("array-container");
  container.innerHTML = ""; // Clear the container
  array.forEach((value) => {
    const barWrapper = document.createElement("div");
    barWrapper.style.display = "flex";
    barWrapper.style.flexDirection = "column";
    barWrapper.style.alignItems = "center";

    // Create the bar
    const bar = document.createElement("div");
    bar.style.height = `${value * 2}px`; // Height scaled for visualization
    bar.style.width = "30px";
    bar.style.margin = "0 5px";
    bar.style.backgroundColor = "#3498db";
    bar.classList.add("bar");

    // Create the value label below the bar
    const valueLabel = document.createElement("span");
    valueLabel.textContent = value;
    valueLabel.style.marginTop = "5px"; // Space between bar and value
    valueLabel.style.fontSize = "12px";

    // Append bar and value label to the wrapper
    barWrapper.appendChild(bar);
    barWrapper.appendChild(valueLabel);

    // Append the wrapper to the container
    container.appendChild(barWrapper);
  });
};

// Utility function to wait for a given time
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Function to swap two elements in the array and visualize the swap
const swap = async (i, j) => {
  [array[i], array[j]] = [array[j], array[i]];

  const bars = document.getElementsByClassName("bar");
  const valueLabels = document.querySelectorAll("#array-container span");

  // Highlight the bars being swapped
  bars[i].style.backgroundColor = "#ffa384";
  bars[j].style.backgroundColor = "#efe7bc";
  await wait(400);

  // Swap the heights of the bars
  [bars[i].style.height, bars[j].style.height] = [
    bars[j].style.height,
    bars[i].style.height,
  ];

  // Swap the values below the bars
  [valueLabels[i].textContent, valueLabels[j].textContent] = [
    valueLabels[j].textContent,
    valueLabels[i].textContent,
  ];

  // Reset the colors
  bars[i].style.backgroundColor = "#74bdcb";
  bars[j].style.backgroundColor = "#74bdcb";
};

// Sorting Algorithms:

// Bubble Sort
const startBubbleSort = async () => {
  let n = array.length;
  let swapped;
  do {
    swapped = false;
    for (let i = 0; i < n - 1; i++) {
      if (array[i] > array[i + 1]) {
        await swap(i, i + 1);
        swapped = true;
      }
    }
    n--;
  } while (swapped);
};

// Selection Sort
const startSelectionSort = async () => {
  let n = array.length;
  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < n; j++) {
      if (array[j] < array[minIndex]) {
        minIndex = j;
      }
    }
    if (minIndex !== i) {
      await swap(i, minIndex);
    }
  }
};

// Insertion Sort
const startInsertionSort = async () => {
  let n = array.length;
  for (let i = 1; i < n; i++) {
    let currentValue = array[i];
    let j = i - 1;
    while (j >= 0 && array[j] > currentValue) {
      array[j + 1] = array[j];
      await wait(400);
      displayArray();
      j--;
    }
    array[j + 1] = currentValue;
    displayArray();
  }
};

// Merge Sort
const mergeSort = async (arr) => {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = arr.slice(0, mid);
  const right = arr.slice(mid);

  const sortedLeft = await mergeSort(left);
  const sortedRight = await mergeSort(right);

  return merge(sortedLeft, sortedRight);
};

const merge = async (left, right) => {
  let result = [];
  let leftIndex = 0;
  let rightIndex = 0;

  while (leftIndex < left.length && rightIndex < right.length) {
    if (left[leftIndex] < right[rightIndex]) {
      result.push(left[leftIndex]);
      leftIndex++;
    } else {
      result.push(right[rightIndex]);
      rightIndex++;
    }
  }

  result = result.concat(left.slice(leftIndex)).concat(right.slice(rightIndex));
  await visualizeMerge(result);
  return result;
};

const visualizeMerge = async (arr) => {
  const bars = document.getElementsByClassName("bar");
  const valueLabels = document.querySelectorAll("#array-container span");
  for (let i = 0; i < arr.length; i++) {
    bars[i].style.height = `${arr[i] * 2}px`;
    valueLabels[i].textContent = arr[i];
    bars[i].style.backgroundColor = "#9b59b6";
    await wait(400);
  }
  for (let i = 0; i < arr.length; i++) {
    bars[i].style.backgroundColor = "#74bdcb";
  }
};

const startMergeSort = async () => {
  const sortedArray = await mergeSort(array);
  array = sortedArray;
  displayArray();
};

// Search Algorithms:

// Linear Search
const startLinearSearch = async () => {
  const target = parseInt(prompt("Enter the value to search for:"));
  for (let i = 0; i < array.length; i++) {
    const bars = document.getElementsByClassName("bar");
    bars[i].style.backgroundColor = "#e74c3c"; // Highlight searched bar
    await wait(500);
    if (array[i] === target) {
      alert(`Found ${target} at index ${i}`);
      bars[i].style.backgroundColor = "#2ecc71"; // Found bar color
      return;
    }
    bars[i].style.backgroundColor = "#3498db"; // Reset bar color
  }
  alert(`${target} not found.`);
};

// Binary Search (requires sorted array)
const startBinarySearch = async () => {
  array.sort((a, b) => a - b); // Sort array first
  const target = parseInt(prompt("Enter the value to search for:"));
  let low = 0;
  let high = array.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const bars = document.getElementsByClassName("bar");
    bars[mid].style.backgroundColor = "#f39c12"; // Highlight middle bar
    await wait(500);

    if (array[mid] === target) {
      alert(`Found ${target} at index ${mid}`);
      bars[mid].style.backgroundColor = "#2ecc71"; // Found bar color
      return;
    }

    if (array[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }

    // Reset bar color
    for (let i = 0; i < array.length; i++) {
      bars[i].style.backgroundColor = "#3498db";
    }
  }

  alert(`${target} not found.`);
};

// Exponential Search
const startExponentialSearch = async () => {
  array.sort((a, b) => a - b);
  const target = parseInt(prompt("Enter the value to search for:"));
  let bound = 1;

  while (bound < array.length && array[bound] < target) {
    bound *= 2;
  }

  let low = bound / 2;
  let high = Math.min(bound, array.length - 1);

  // Perform Binary Search within the range [low, high]
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const bars = document.getElementsByClassName("bar");
    bars[mid].style.backgroundColor = "#f39c12";
    await wait(500);

    if (array[mid] === target) {
      alert(`Found ${target} at index ${mid}`);
      bars[mid].style.backgroundColor = "#2ecc71";
      return;
    }

    if (array[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }

    for (let i = 0; i < array.length; i++) {
      bars[i].style.backgroundColor = "#3498db";
    }
  }

  alert(`${target} not found.`);
};

// Ternary Search
const startTernarySearch = async () => {
  array.sort((a, b) => a - b); // Sort array first
  const target = parseInt(prompt("Enter the value to search for:"));
  let left = 0;
  let right = array.length - 1;

  while (right >= left) {
    const mid1 = left + Math.floor((right - left) / 3);
    const mid2 = right - Math.floor((right - left) / 3);

    const bars = document.getElementsByClassName("bar");
    bars[mid1].style.backgroundColor = "#f39c12"; // Highlight mid1
    bars[mid2].style.backgroundColor = "#f39c12"; // Highlight mid2
    await wait(500);

    if (array[mid1] === target) {
      alert(`Found ${target} at index ${mid1}`);
      bars[mid1].style.backgroundColor = "#2ecc71"; // Found color
      return;
    } else if (array[mid2] === target) {
      alert(`Found ${target} at index ${mid2}`);
      bars[mid2].style.backgroundColor = "#2ecc71"; // Found color
      return;
    }

    if (target < array[mid1]) {
      right = mid1 - 1;
    } else if (target > array[mid2]) {
      left = mid2 + 1;
    } else {
      left = mid1 + 1;
      right = mid2 - 1;
    }

    // Reset bars
    for (let i = 0; i < array.length; i++) {
      bars[i].style.backgroundColor = "#3498db";
    }
  }

  alert(`${target} not found.`);
};

// Initialize with a default array on page load
window.onload = () => {
  document.getElementById("arrayInput").value = "10, 20, 5, 30, 15, 25";
  generateArrayFromInput();
};
