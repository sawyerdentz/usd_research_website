import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import OpportunityDetail from './pages/OpportunityDetail';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/opportunity/:id" element={<OpportunityDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

