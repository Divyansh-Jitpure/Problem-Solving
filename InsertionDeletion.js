let arr = [1, 2, 4, 5];

// Function to insert a value at a specific index in the array
const insertion = (arr, index, value) => {
  // Shift elements to the right to make space for the new value
  for (let i = arr.length; i > index; i--) {
    arr[i] = arr[i - 1];
  }
  // Insert the new value at the specified index
  arr[index] = value;
  console.log(arr); // Print the updated array
};

insertion(arr, 2, 3); // Insert 3 at index 2

// Function to delete an element at a specific index in the array
const deletion = (arr, index) => {
  // Check if the index is within array bounds
  if (index < arr.length) {
    // Shift elements to the left to overwrite the deleted element
    for (let i = index; i < arr.length - 1; i++) {
      arr[i] = arr[i + 1];
    }
    // Decrease the array length by 1 to remove the last duplicate element
    arr.length = arr.length - 1;
  }
  console.log(arr); // Print the updated array
};

deletion(arr, 6); // Try to delete element at index 6 (out of bounds)
