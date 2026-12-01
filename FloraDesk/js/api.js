const response = await fetch("http://localhost:3000/plants");

const plants = await response.json();

console.log(plants);