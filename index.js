function greet(name) {
  return `Hello, ${name}! You are learning CI/CD.`;
}

console.log(greet("Developer"));

module.exports = { greet };