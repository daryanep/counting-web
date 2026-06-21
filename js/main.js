
let count = 0
let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")

countEl.innerText = count

function counting() {
    count += 1
    countEl.innerText = count
    return count
}

function saving() {
    let countStr = count + "; "
    if (count == 0) {
        alert("Count number invalid")
    }
    else {
        saveEl.textContent = countStr + saveEl.textContent
        count = 0
        countEl.innerText = count
    }
}

function reset() {
    saveEl.textContent = ""
}