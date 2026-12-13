import React, { Component } from 'react';
import { withRouter } from 'react-router-dom';
import './Landing.css';

class Landing extends Component {
    render() {

    return (
      <div className="Logout">
        <div style={{ margin: "0px" }}>
          <button className='logout-button-style' onClick={() => {window.location.assign('/home');}}>GET YOUR RECEIPT</button>
        </div>
      </div>
    ) 
  }
}

export default Landing;