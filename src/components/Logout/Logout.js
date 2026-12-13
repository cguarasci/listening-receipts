import React from 'react';
import { withRouter } from 'react-router-dom';
import Spotify from '../../util/Spotify';
import './Logout.css';

class Logout extends React.Component {
  handleLogout = () => {
    Spotify.logout();
  }

  render() {
    return (
      <div className="Logout">
        <div style={{ margin: "0px" }}>
          <button className='logout-button-style' onClick={() => {window.location.assign('/landing');}}>LOGOUT</button>
        </div>
      </div>
    );
  }
}

export default Logout;
