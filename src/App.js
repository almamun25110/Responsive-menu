import './App.css';
import { useState } from 'react';
import './Button.css';

function App() {
  let [menuStatus,setMenuStatus] = useState(false)
  let [modelStatus,setModelStatus]= useState(false)
  return (
    <div className="App">
      <button className='button' onClick={()=>setModelStatus(true)}> Click me </button>
      <div onClick={()=>setModelStatus(false)} className={`Overlay ${modelStatus ? 'modelShow' : '' }`}></div>
      <div className= {`model ${modelStatus ? 'showModel' : '' }`}>
        <h3>Enquiry Now <span onClick={()=>setModelStatus(false)}>&times;</span></h3>
      </div>

      <button className='menuIcon' onClick={()=>setMenuStatus(!menuStatus)}>
        {menuStatus ? <span>&times;</span> : <span>&#9776;</span>}
        </button>
     <div className={`menu ${menuStatus ?  'activeMenu' : ''}`}>
      <ul>
        <li>Home</li>
        <li>About</li>
        <li>Courses</li>
        <li>Gallery</li>
        <li>Contact Us</li>
      </ul>
     </div>
    </div>
  );
}

export default App;
