
import { useState } from 'react';
import './App.css';
import Age from './components/Age';
import Instructions from './components/Instructions';

function App() {
  const [age, setAge] = useState(99);
  const handleClick = () => setAge(age + 1);
  const someValue = {value: "someValue"};

  const doSomething = () =>{
     return someValue
  }

  return (
    <div className="App">
       <h1>Log Rocket</h1>
       <Age age={age} handleClick={handleClick}/>
       <Instructions doSomething={doSomething}/> 
    </div>
  );
}

export default App;
