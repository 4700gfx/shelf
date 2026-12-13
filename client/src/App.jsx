import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Shelf from './pages/Shelf';
import Search from './pages/Search';
import BookDetail from './pages/BookDetail';
import Stats from './pages/Stats';
import Dev from './pages/Dev';
import NotFound from './pages/NotFound';

function App() {
	return (
		<Routes>
			<Route element={<Layout />}>
				<Route path='/' element={<Landing />} />
				<Route path='/shelf' element={<Shelf />} />
				<Route path='/search' element={<Search />} />
				<Route path='/books/:id' element={<BookDetail />} />
				<Route path='/stats' element={<Stats />} />
				<Route path='*' element={<NotFound />} />
				<Route path='/dev' element={<Dev />} />
			</Route>
		</Routes>
	);
}

export default App;
