import React from 'react';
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
          <button className='logout-button-style' onClick={window.location.href='/home'}>LOGOUT</button>
        </div>
      </div>
    );
  }
}

//onClick={this.handleLogout}

export default Logout;
