import './App.css'
import Navbar from './components/Navbar'
import './index.css'; 

function App() {
  const userName = "John Doe";
  return (
    <>
      <Navbar userName={userName}/>
    </>
  )
}

export default App
