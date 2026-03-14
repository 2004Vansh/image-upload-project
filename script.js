document.getElementById("uploadForm").addEventListener("submit", async function(e){

e.preventDefault()

let fileInput = document.getElementById("image")

let formData = new FormData()
formData.append("image", fileInput.files[0])

let response = await fetch("http://localhost:3000/upload",{
    method:"POST",
    body:formData
})

let data = await response.text()

document.getElementById("message").innerText = data

})