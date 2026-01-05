import { useState } from "react";


export default function Board(){
  const[xIsNext,setXIsNext]=useState(true)
 const [squares,setSquares]=useState(Array(9).fill(null))

 function handleClick(i){
   // console.log("clicked")
   const nextSquares=squares.slice()
  //  to remove multiple changing
   if (calculateWinner(squares) || squares[i]) {
      return;
    }
   if(xIsNext){
        nextSquares[i]="X"
       }
    else{
      nextSquares[i]="O"
    }   
  
   setSquares(nextSquares)
   setXIsNext(!xIsNext)
    
  }

  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = 'Winner: ' + winner;
  } else {
    status = 'Next player: ' + (xIsNext ? 'X' : 'O');
  }

  return(
    <>
      <div className="status">{status}</div>
      <div className="board-row">
         <Square value={squares[0]} onSquareClick={()=>handleClick(0)}/>
         <Square value={squares[1]} onSquareClick={()=>handleClick(1)}/>
         <Square value={squares[2]} onSquareClick={()=>handleClick(2)}/>
      </div>

      <div className="board-row">
         <Square value={squares[3]} onSquareClick={()=>handleClick(3)}/>
         <Square value={squares[4]} onSquareClick={()=>handleClick(4)}/>
         <Square value={squares[5]} onSquareClick={()=>handleClick(5)}/>
      </div>

      <div className="board-row">
         <Square value={squares[6]} onSquareClick={()=>handleClick(6)}/>
         <Square value={squares[7]} onSquareClick={()=>handleClick(7)}/>
         <Square value={squares[8]} onSquareClick={()=>handleClick(8)}/>
      </div>
    </>
  );
}
function Square({value,onSquareClick}){
    return <button className="square" onClick={onSquareClick}>
      {value}
      </button>
  }

  function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
// const fruit=[
//             {title:"cabbage", id:1, isProduct:true},
//             {title : 'Garlic', id:2, isProduct:false },
//             {title:'mango', id:3 ,isProduct:true }
//             ];
//             const product=fruit.map((pro)=><li key={pro.id} style={{color: pro.isProduct?'green':'gray'}} >
//                 {pro.title}
//                 </li>)

// return(
//     <div>
//         {product}
//     </div>
// )

//  const [value,setValue]=useState(0)
// const handleCount=()=>{
//     setValue( value+1)
// } 

// return(
//     <div>
//         <Counter coun={value} click={handleCount}/>
//         <Counter coun={value} click={handleCount} />
//     </div>
// )
// }

// function Counter({coun,click}){
   
// return(
//     <div>
//       you are {coun} times clicked
//       <button onClick={click}>count</button>
      
//     </div>
// )


// }