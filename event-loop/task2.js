
console.log("Start");
setTimeout(() => console.log("Timer"), 0);
async function test() {
  console.log("Inside");
  await Promise.resolve();
  console.log("After await");
}
test();
console.log("End");
