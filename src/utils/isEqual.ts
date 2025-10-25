/* eslint-disable @typescript-eslint/no-explicit-any */
// The following line is a comment to disable ESLint rule that warns about using 'any' type explicitly.
// In this case, it's disabled because the function takes two parameters of any type.

// Exporting a function named isEqual with two parameters, objA and objB, both of type 'any'.
export function isEqual(objA: any, objB: any) {
  // The function uses JSON.stringify to convert the objects into JSON strings
  // and then compares the resulting strings for equality.
  // This is a simple but effective way to check if the contents of two objects are the same.

  // Return true if the JSON strings of objA and objB are equal, indicating that the objects are the same.
  // Return false otherwise.
  return JSON.stringify(objA) === JSON.stringify(objB);
}
