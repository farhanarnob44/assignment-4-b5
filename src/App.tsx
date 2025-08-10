
import { Outlet } from 'react-router';
import './App.css'

import Navigation from './components/layout/Navbar';
import Footer from './components/layout/Footer';

function App() {


  return (
    <div className='bg-[#1D232A] min-h-screen'>
      <div className='relative'>
        <Navigation></Navigation>
      </div>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>

  )
}

export default App;
