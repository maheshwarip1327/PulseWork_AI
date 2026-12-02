import './App.css'
import Header from './Header';
import Home from './Home';
import Products from './Products';
import Recipes from './Recipes'
import{BrowserRouter, Routes,Route} from "react-router-dom"
import Register from './Register';
import Login from './Login';
import Gallery from './Gallery';
import Photos from './Photos';
import Users from './Users';
import Carts from './Carts';
import Comments from './Comments';

function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/recipes' element={<Recipes/>}/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/' element={<Home/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/gallery' element={<Gallery/>}/>
        <Route path='/photos' element={<Photos/>}/>
        <Route path='/users' element={<Users/>}/>
        <Route path='/carts' element={<Carts/>}/>
        <Route path='/comments' element={<Comments/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;
