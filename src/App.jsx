import { Routes, Route } from "react-router-dom"
import Layout from "./components/Layout";
import Home from "./components/Home";
import About from "./components/About";
import NotFound from "./components/NotFound";
import Login from "./components/Login";
import Register from "./components/Signup"
import ChatLayout from "./components/ChatLayout";
import Chat from "./pages/Chat";
function App() {

  return (

    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Register />} />

      </Route>
      <Route element={<ChatLayout/>}>
        <Route path="/chat" element={<Chat />}/>
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>



  )
}

export default App