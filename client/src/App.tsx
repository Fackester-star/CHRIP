import Navbar from './components/Navbar'
import Login from './pages/Login'
import ConversationScene from './components/ConversationScene'
import './App.css'

function App() {
  return (
    <>
      <ConversationScene />
      <Navbar />
      <Login />
    </>
  )
}

export default App