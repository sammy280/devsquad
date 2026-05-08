import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar        from './components/Navbar';
import Footer        from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import Home          from './pages/Home';
import Projects      from './pages/Projects';
import Contact       from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" toastOptions={{ duration: 4000 }}/>
      <Navbar/>
      <Routes>
        <Route path="/"         element={<Home/>}/>
        <Route path="/projects" element={<Projects/>}/>
        <Route path="/contact"  element={<Contact/>}/>
        <Route path="*" element={
          <div style={{ textAlign:'center', padding:'120px 5vw' }}>
            <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:48, marginBottom:16 }}>404</h2>
            <p style={{ color:'var(--ink2)' }}>Page not found.</p>
          </div>
        }/>
      </Routes>
      <Footer/>
      <WhatsAppFloat/>
    </BrowserRouter>
  );
}
