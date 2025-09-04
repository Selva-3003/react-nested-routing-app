import './App.css';
import { Link, Route, Routes } from 'react-router-dom';
import Courses from './pages/Courses';
import Search from './components/Search';
import List from './components/List';
import Home from './pages/Home';

function App() {
  return (
    <div className="App">
      <nav>
        <Link style={{ padding: '8px' }} to='/'>Home</Link>
        <Link style={{ padding: '8px' }} to='/courses'>Courses</Link>
      </nav>

      <Routes>
        <Route path='/' element={<Home />} />
        {/*Parent Route*/}

        <Route path='/courses' element={<Courses />}>
          {/*Child Route*/}
          <Route path='search' element={<Search />} />
          <Route path='list' element={<List />} />
        </Route>
        <Route path='*' element={<div>No Page Found</div>}/>
      </Routes>
    </div>
  );
}

export default App;
