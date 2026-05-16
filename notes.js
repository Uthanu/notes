
let notes = []
let input = document.getElementById("text")

let k = document.getElementById("notes")
let button = document.getElementById("btn")

button.addEventListener("click", () => {
    let text = input.value
    console.log(text);

    notes.push(text)
    console.log(notes);

    // if (text===""){
    //     alert("Enter any Notes")
    //     return

    // }

    localStorage.setItem("notes", JSON.stringify(notes))
    input.value = ""
    k.innerHTML = ""
    for (let note of notes) {
        let li = document.createElement("li")
        li.innerText = note
        k.append(li)


    }
})


