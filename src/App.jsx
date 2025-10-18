import { Route, Routes } from 'react-router-dom';
import './App.css';
import Topbar from './components/Topbar'; 
import { About, Contact, Services, Home } from './components/Pages';

function App() {
  return (
    <div className="App">
      <Topbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
      </Routes>
    </div>
  );
}

export default App;