import { useEffect, useState } from "react";
import "./App.css";
import DiceCont from "./diceCont";
import { nanoid } from "nanoid";
import Confetti from "react-confetti"

function App() {
  const [complete,setComplete]=useState(false)
function chekCompletd(){
const held=An.every(di=>di.sel)
const fistvalue=An[0].num
const sameValue=An.every(di=>di.num==fistvalue)
 return (held && sameValue)

}
const [rolCount,setRolCount]=useState(0)
  function ini(){
    const bn = [];

    for (let i = 0; i < 10; i++) {
      bn[i] = {
        num: Math.floor(Math.random() * 6 + 1),
        sel: false,
        id: nanoid(),
      };
    }
    return bn
  }
  const [An, setAn] = useState(ini);
  useEffect(()=>{setComplete(chekCompletd)},[An])

  
  function hold(id){
    setAn(An.map((dice)=>{
      if(dice.id==id)
        return{...dice,sel:!dice.sel}
else return dice
    }))
  }
  
  return (
    <div className="main-con">
    
    {complete && <Confetti/>}
      {complete&&<h1 className="win">CONGRATULATION YOU WON!!! </h1>}
      {complete&&<div>
        <h7>current score:{rolCount}</h7> <br></br>
        <h7>last score:{localStorage.getItem("last")}</h7>
        </div>}
      <div className="outer-con">
        <div className="inner-con">
          <p className="game-name">Tenzies</p>
          <p className="game-dis">
            Roll until all dice are the same. Click each die to freeze it at its
            current value between rolls.
          </p>
          <DiceCont An={An} setAn={setAn} hold={hold} chekCompletd={chekCompletd} setComplete={setComplete} />

      {    !complete?
      <button
            className="roll-btn"
            onClick={() => {
              setRolCount(prevState=>prevState+1)
              localStorage.setItem("rolCount",JSON.stringify(rolCount))
              
              const cn = An.map((dice) => {
                if (dice.sel == false) {
                  return {
                    num: Math.floor(Math.random() * 6 + 1),
                    sel: false,
                    id: nanoid(),
                  };
                } else return dice;
              });

              setAn(cn);
            }}
          >
            Roll
          </button>
          :
          <div>
          <button  className="roll-btn" onClick={()=>{
            localStorage.setItem("last",JSON.stringify(rolCount))
            localStorage.setItem("rolCount",JSON.stringify(0))
            setRolCount(0)
            setAn(ini)
            setComplete(false)}}>Reset</button>
          
            </div>
            }
         
        </div>
      </div>
    </div>
  );
}

export default App;
