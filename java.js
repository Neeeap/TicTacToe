let gameBoard=document.createElement("div")
pick=document.createElement("p")
document.querySelector("#start").addEventListener("click", () =>{
    if (gameBoard.isConnected){
        gameBoard.remove()
    }
    pick.textContent="Pick a marker"
    markDiv=document.createElement("div")
    mark1=document.createElement("button")
    mark2=document.createElement("button")
    mark1.textContent="X"
    mark1.id="X"
    mark2.textContent="O"
    mark2.id="O"
    markDiv.id="markers"
    if (pick.isConnected){
        pick.remove()
        document.querySelector("#markers").remove()
    }
    document.querySelector("#main").append(pick, markDiv)
    markDiv.append(mark1, mark2)
    gameStart()
})
const gameStart=function() {
    Btns=[document.querySelector("#X"),document.querySelector("#O")]
    player=[true,false]
    win=false
    draw=false
    turns=0
    squares=[1,2,3,4,5,6,7,8,9]
    player1=[]
    player2=[]
    for (let i=0;i<=1;i++) {
    Btns[i].addEventListener("click", () => {
        gameBoard=document.createElement("div")
        gameBoard.classList.add("gameBoard")
        document.querySelector("#main").appendChild(gameBoard)
        for (let j =0;j<=8;j++){
            let block=document.createElement("div")
            block.classList.add("block")
            block.addEventListener("click", () => {
                marker=document.createElement("p")
                if (player[0]==true){marker.textContent="X"}
                else {marker.textContent="O"}
                marker.style.margin="0px"
                marker.style.fontSize="13vw"
                block.appendChild(marker)
                gamePlay(player,squares[squares.indexOf(j+1)])

            }, {once:true})
            gameBoard.appendChild(block)
        }
        document.querySelector("#markers").remove()
        pick.remove()
    })
};}

let gamePlay=function(player,blockNumber) {
    turns+=1
    if (player[0]==true){
        player1.push(blockNumber)
        squares.splice(squares.indexOf(blockNumber),1)
        winOrDraw(player1, 1)
        player[0]=false
        player[1]=true
    }
    else {
        player2.push(blockNumber)
        squares.splice(squares.indexOf(blockNumber),1)
        winOrDraw(player2, 2)
        player[0]=true
        player[1]=false
    }
    console.log(player1,player2)
    if (win==true){
        alert(`Player ${player.indexOf(false)+1} wins!`)
    }
    else if (turns==9){
        alert("It's a draw!")
    }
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