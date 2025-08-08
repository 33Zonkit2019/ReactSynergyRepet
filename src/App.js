import { useEffect, useState } from "react";
import './App.css'

function App() {
  let objBars = {
    twix: 40,
    cocaCola: 65,
    kirieshki: 15,
  }
  let balance = 110;
  let { twix,cocaCola,kirieshki} = objBars
  let [price, setPrice] = useState({t: null, c: null, k: null})
  const watchPrice = () => {
    setPrice({
      t: twix,
      c: cocaCola,
      k: kirieshki
    })
  }
  
  const [firstNum, setFirstNum] = useState(0)
  const [secondNum, setSecondNum] = useState(0)
  const [vlue, setVlue] = useState(0)
  const [secondAreaUrl, setSecondAreaUrl] = useState('')
  const secondAreaFirstNum = ()=>{
    setFirstNum(firstNum + 1)
  }
  const secondAreaSecondNum = ()=>{
    setSecondNum(secondNum + 1)
  }
  const secondAreaEqual = ()=>{
    setVlue(firstNum + secondNum)
  }
  const secondAreaNewDog = () => {
      fetch('https://dog.ceo/api/breeds/image/random')
      .then((res) => res.json())
      .then((data) => setSecondAreaUrl(data.message))
  };
  useEffect(()=>{
    secondAreaNewDog()
  },[])
  return (
    <div className="App">
      <div>
      <div className="firstDiv">
        <h1>Tвой баланс {balance}</h1>
        <h1>Ценик в магните на твикс = {twix}</h1>
        <button onClick={watchPrice}>Показать ценики</button>
        <h1>twix {price.c}</h1>
        <h1>cocaCola {price.t}</h1>
        <h1>kirieshki {price.k}</h1>  
      </div>
      <div className="firstHomework">
        <ol className="olSpisok">
          <li>JavaScript</li>
          <li>Python</li>
          <li>C++</li>
          <li>GO</li>
          <li>0101</li>
        </ol>
      </div>
      </div>

      <div className="secondArea">
        <div className="countSumNum">
          <div className="firstSumCountNum">{firstNum}</div>
          <div className="secondSumCountNum">{secondNum}</div>
        </div>
        <div className="resultStation">
          <div className="secontAreaBTN">
            <button onClick={secondAreaFirstNum} className="secondAreaButton">+</button>
            <button onClick={secondAreaEqual} className="secondAreaButton">=</button>
            <button onClick={secondAreaSecondNum} className="secondAreaButton">+</button>
          </div>
          <div className="divSecondAreaInp">
            <input value={vlue} className="secondAreaInp"></input>
          </div>
        </div>
        <div className="secondAreaImg">
          <img className="secondAreaImg" src={secondAreaUrl}/>
          <button className="secondAreaBtnDog" onClick={secondAreaNewDog}>Поменять собаку</button>
        </div>
      <div>
      </div>
      </div>
    </div>
  );
}

export default App;
