import './App.css'
import { Route, Routes } from 'react-router';
import HomePage from './Pages/HomePage/Home.page'
import NavBar from './UI/NavBar';
import DestinationPage from './Pages/DestinationsPage/Destination.page';
import DestinationSummary from './Pages/DestinationsSummary/DestinationSummary.page';

// <Route index element={<HomePage/>}/>  = DEFAULT PAGE
function App() {

  return (
    <>
      <NavBar/>
      <Routes>
        <Route index element={<HomePage/>}/> 
        <Route path='/destinations' element={<DestinationPage/>}/>
        <Route path='/destinations/:id' element={<DestinationSummary/>}/>
      </Routes>
      
    </>
  )
}

export default App
