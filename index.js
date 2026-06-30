function rolldice(){
    const rollCount = document.getElementById("rollCount").value;
    const resultLabel = document.getElementById("resultLabel");
    const imageLabel = document.getElementById("imageLabel");
    let values = [];
    let images = [];

    for (let i = 0; i < rollCount; i++){
        let num = Math.floor(Math.random() * 6) + 1;
        values.push(num);
        images.push(`<img src="dice_roll/${num}.png" alt="Dice: ${num}">`);
    }

    resultLabel.textContent = `Dice: ${values.join(`, `)}`;
    imageLabel.innerHTML = images.join('');
}