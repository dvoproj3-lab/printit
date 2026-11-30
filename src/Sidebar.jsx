
import { useNavigate } from 'react-router-dom';

function Sidebar() {

  const navigate = useNavigate();

  return (
    <div className="sidebar">

      <h2>PrintIt</h2>

      <nav>
        <button onClick={() => navigate('/Dashboard')}>
          Dashboard
        </button>

        <button onClick={() => navigate('/Upload')}>
          Upload Document
        </button>

        <button onClick={() => navigate('/Requests')}>
          My Requests
        </button>

        <button onClick={() => navigate('/')}>
          Logout
        </button>
      </nav>

    </div>
  );
}

export default Sidebar;