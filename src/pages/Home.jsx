import { useNavigate } from 'react-router-dom';
import '../App.css';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1 className="title">Welcome to Users Finder</h1>
      <p>Find users quickly and easily.</p>
        <div className='homebtnContainer'>
      <button className='homebtn' onClick={() => navigate('/users')}>Go to Users</button>
      </div>
    </div>
  );
}

export default Home;
