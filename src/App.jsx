import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './Home';
import Continue from './Continue';
import Tasks from './Tasks';
import Timer from './timer';

function App() {
  return (
    <Router>
            <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/continue" element={<Continue />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/timer" element={<Timer />} />
      </Routes>
    </Router>
    
  );
}

export default App;