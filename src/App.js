
import './App.css';
import { useState } from 'react';
import MyComponent from './components/MyComponent';


function App() {

  const [user , setUser] = useState({name:"Pranay"})

  // function changeUserName() {
  //   user.name = "Guddu";
  //   setUser(user);
  // }

  // function changeUserName() {
  //   setUser({
  //     ...user,
  //     name:"Guddu"
  //   })
  // }

  function changeUserName() {
     setUser({...user});
  }
  return (
    <div className="App">
        <h1>Hello Log Rocket</h1>
        <MyComponent user={user}/>
        <button onClick={changeUserName}>Change user name</button>

    </div>
  );
}

export default App;
