const toys = [
  { name: "Optimus Prime", series: "Masterpiece", price: 3200 },
  { name: "Megatron",      series: "Studio Series", price: 1800 },
  { name: "Fallen", series: "Black Mamba", price: 1500}
];
console.log(toys.length);
const wall = document.getElementById("wall");  
for(const toy of toys){
    console.log(`${toy.name} (${toy.series}) $${toy.price}`);
    const card =` <div class="card">
    <h3>${toy.name}</h3>
    <p>系列：${toy.series}</p>
    <p>價格:${toy.price}</p>
    </div>`;
    wall.innerHTML += card;
}

