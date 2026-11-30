
import Sidebar from './Sidebar.jsx';

function Dashboard() {

  return (
    <div className="dashboard-layout">

      {/* Sidebar */}
      <Sidebar />

      {/* Main dashboard content */}
      <div className="dashboard-container">

        <h1>Welcome to PrintIt</h1>

        <p>Manage your printing requests here.</p>

        <div className="dashboard-cards">

          <div className="card">
            <h3>Total Requests</h3>
            <p>12</p>
          </div>

          <div className="card">
            <h3>Pending Requests</h3>
            <p>3</p>
          </div>

          <div className="card">
            <h3>Completed Requests</h3>
            <p>9</p>
          </div>

        </div>

        <div className="pending-requests">

          <h2>Recent Printing Requests</h2>

          <table>
            <thead>
              <tr>
                <th>Document Name</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Assignment.pdf</td>
                <td>15 Nov 2026</td>
                <td>Completed</td>
              </tr>

              <tr>
                <td>Resume.pdf</td>
                <td>16 Nov 2026</td>
                <td>Pending</td>
              </tr>
            </tbody>
          </table>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;
