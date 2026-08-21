function generateNumber() {

    const input1 = Math.ceil(document.querySelector('.input').value)
    const input2 = Math.floor(document.querySelector('.input-1').value)
    const result = Math.floor(Math.random() * (input2 - input1 + 1)) + input1

    alert(result)
}