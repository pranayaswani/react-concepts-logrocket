
import './App.css';
import { useState } from 'react';


function App() {
 // const [count,setCount] = useState(0);

  // const handleClick = () => {
  //    setCount(count+1);
  //    console.log("log 1:",count)
  //    setCount(count+1);
  //    console.log("log2",count)
  //    setCount(count+1);
  //    console.log("log3",count)

  // }

  const [name,setName] = useState('');
  const [age,setAge] = useState('');
  const [address,setAddress] = useState('');

  const handleClick = ()=>{
    setName("Amaka");
    setAge(20);
    setAddress("No 3 Rodeo drive")
  }
  return (
    <div className="App">
       <p>Name is {name}</p>
       <p>Age is {age}</p>
       <p>Address is {address}</p>
       <div>
          <button onClick={handleClick}>Update Everything</button>
       </div>
    </div>
  );
}

export default App;
