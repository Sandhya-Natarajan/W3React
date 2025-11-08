import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import { BrowserRouter,Route,Routes,Link } from 'react-router-dom';
import User from './User';
import NewBooks from './components/NewBooks';
import OldBooks from './components/OldBooks';
import App from './App';
import ApiProject from './components/ApiProject';


function Welcome()
{

    return(
        <div className="App">
                <ul id='mainmenu'>
                    <li><Link to='/'>Home</Link></li>
                    <li><Link to='/about'>About us</Link></li>
                    <li><Link to='/contact'>Contact us</Link></li>
                    <li><Link to='/user/1'>User</Link></li>
                    <li><Link to='/books/old-books'>Old Books</Link></li>
                    <li><Link to='/books/new-books'>New Books</Link></li>
                    <li><Link to='/game-project'>Game Project</Link></li>
                    <li><Link to='/mini-project'>Mini Project</Link></li>


                </ul>

                <Routes>
                    <Route path='/' element={<Home/>}/>
                    <Route path='/about' element={<About/>}/>
                    <Route path='/contact' element={<Contact/>}/>
                    <Route path='/user/:id' element={<User/>}/>
                    <Route path='/Books'>
                        <Route path='old-books' element={<OldBooks/>}/>
                        <Route path='new-books' element={<NewBooks/>}/>
                    </Route>
                    <Route path='/game-project' element={<App/>} />
                    <Route path='/mini-project' element={<ApiProject/>} />


                </Routes>



        </div>
    )
}

export default Welcome;