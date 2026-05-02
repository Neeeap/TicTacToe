win=false
draw=false
turns=0
squares=[1,2,3,4,5,6,7,8,9]
player1=[]
player2=[]
const winner = function(number){
    alert(`Player ${number} wins!`)
}
const gamePlay= function(){
    while (win === false && draw === false){
        turn1=Number(prompt("Player 1, pick 1-9"))
        if (!player1.includes(turn1)){
            turns+=1
            player1.push(turn1)
            squares.splice(squares.indexOf(turn1),1)
            winOrDraw(player1, 1)
            if (win==true){
                winner(1)
                break
            }
        }
        turn2=Number(prompt("Player 2, pick 1-9"))
        if (!player2.includes(turn1)){
            turns+=1
            player2.push(turn2)
            squares.splice(squares.indexOf(turn2),1)
            winOrDraw(player2, 2)
            if (win==true){
                winner(2)
                break
        }
    }}
    if (draw==true){
        alert("It's a draw!")
    }
    return
}
const winOrDraw = function(player, number){
    if ((player.includes(1) && player.includes(2) && player.includes(3)) ||
    (player.includes(4) && player.includes(5) && player.includes(6)) ||
    (player.includes(7) && player.includes(8) && player.includes(9)) ||
    (player.includes(1) && player.includes(4) && player.includes(7)) ||
    (player.includes(2) && player.includes(5) && player.includes(8)) ||
    (player.includes(3) && player.includes(6) && player.includes(9)) ||
    (player.includes(1) && player.includes(5) && player.includes(9)) ||
    (player.includes(3) && player.includes(5) && player.includes(7))){
        win=true
    }
    else if (turns===9){
        draw=true
    }
}
gamePlay()
alert("game has finished")