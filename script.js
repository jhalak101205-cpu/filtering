let input = document.getElementById('search')
let list = document.getElementById('list')

let animals = [
  "javascript tutorial",
  "javascript array methods",
  "java vs javascript",
  "html css projects",
  "how to learn web development",
  "best coding practices",
  "react vs angular",
  "node js interview questions",
  "frontend roadmap 2026",
  "how to use github",
  "open source beginner projects",
  "gsoc preparation guide"
]

animals.forEach((animal)=>{
    let li = document.createElement('li')
    li.innerText = animal;
    // list.appendChild(li);
})

input.addEventListener("input",()=>{
    let text = input.value.toLowerCase();

    if(text === ""){
        list.innerHTML = ""
        return;}

    let filters = animals.filter((animal)=>{
        return animal.toLowerCase().includes(text);
    })

    list.innerHTML = ""; 
  
    filters.forEach((animal)=>{
        let li = document.createElement('li')

        let highlighted = animal.replace(
            new RegExp(text, "gi"),
            `<span style="color:blue">${text}</span>`
        )

        li.innerHTML = highlighted;
        list.appendChild(li);
    })
})