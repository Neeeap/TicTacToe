name1=document.querySelector("#player1")
name2=document.querySelector("#player2")
startBtn=document.querySelector("#start")
infoDivPres=true
let turnName=document.createElement("p")
let validate=function(){
    if (name1.value.trim() != "" && name2.value.trim() != ""){
        startBtn.disabled=false
    }
    else {startBtn.disable=true}
}
name1.addEventListener("input", validate)
name2.addEventListener("input", validate)



let gameBoard=document.createElement("div")
pick=document.createElement("p")
startBtn.addEventListener("click", () =>{
    if (gameBoard.isConnected){
        gameBoard.remove()
    }
    pick.textContent="Pick a marker, player 1"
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
    if (infoDivPres==true){
        document.querySelector("#info").remove()
        infoDivPres=false
    }
    if (turnName.isConnected){
        turnName.remove()
    }
    startBtn.style.marginBottom="0px"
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
        if (Btns[i].id=="X"){
            player[0]=true
            player[1]=false
        }
        else{
            player[0]=false
            player[1]=true
        }
        for (let j =0;j<=8;j++){
            let block=document.createElement("div")
            block.classList.add("block")
            block.addEventListener("click", () => {
                if (win==true){
                    return
                }
                marker=document.createElement("p")
                if (player[0]==true){marker.textContent="X"}
                else {marker.textContent="O"}
                marker.style.margin="0px"
                marker.style.fontSize="11vw"
                block.appendChild(marker)
                gamePlay(player,squares[squares.indexOf(j+1)])

            }, {once:true})
            gameBoard.appendChild(block)
        }
        turnName.textContent=`Your turn, ${name1.value}`
        document.querySelector("#main").appendChild(turnName)
        document.querySelector("#markers").remove()
        pick.remove()
    })
};}

let gamePlay=function(player,blockNumber) {
    turns+=1
    if (player[0]==true){
        turnName.textContent=`Your turn, ${name2.value}`
        player1.push(blockNumber)
        squares.splice(squares.indexOf(blockNumber),1)
        winOrDraw(player1, 1)
        player[0]=false
        player[1]=true
    }
    else {
        turnName.textContent=`Your turn, ${name1.value}`
        player2.push(blockNumber)
        squares.splice(squares.indexOf(blockNumber),1)
        winOrDraw(player2, 2)
        player[0]=true
        player[1]=false
    }
    if (win==true){
        let pickWinner=[name1.value, name2.value]
        turnName.textContent=`${pickWinner[player.indexOf(false)]} wins!`
    }
    else if (turns==9){
        turnName.textContent="It's a draw!"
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