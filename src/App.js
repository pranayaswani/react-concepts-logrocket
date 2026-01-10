
import './App.css';
import React,{createContext} from 'react';
import Button from './Hooks/Button';
export const captionContext = createContext();

function App() {
  const caption = "Update Value ";
  
  return (
    <captionContext.Provider value={caption}>
    <div className="App">
       <h1>Hello From Log rocket</h1>
       <Button/>
    </div>
    </captionContext.Provider>
  );
}

export default App;
