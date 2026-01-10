
import './App.css';
import { useCallback, useState } from 'react';
import Age from './components/Age';
import Instructions from './components/Instructions';

function App() {
  const [age, setAge] = useState(99);
  const handleClick = ()=> setAge(age+1)
  const someValue = "someValue";

  // const doSomething = () =>{
  //   return someValue;
  // }

  const doSomething = useCallback(()=>{
      return someValue 
  },[someValue])
  return (
    <div className="App">
      <Age age={age} handleClick={handleClick}/>
      <Instructions doSomething={doSomething}/>
    </div>
  );
}

export default App;
