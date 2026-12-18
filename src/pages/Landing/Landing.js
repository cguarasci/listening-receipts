import React, { Component } from 'react';
import { withRouter } from 'react-router-dom';
import './Landing.css';

class Landing extends Component {
    render() {

    return (
      <div className="landing-pg-content">
        <div className="landing-pg-column">
          <div className="landing-pg-text">
            <p className="landing-pg-title">
              SPOTIFY RECEIPTS
            </p>
            <p className="landing-pg-description">
              Your listening history is Wrapped and you're ready to go... Ready for your receipt?
            </p>
            <p className="landing-pg-description">
              Your print will show you your last 25 ordered songs, around how much you made the artist per play, and maybe even give you some coupons for next time based on your purchase.
            </p>
            <button className='spinner-btn-two' onClick={() => {window.location.assign('/home');}}><span class="spinner-btn-two__content"><span class="spinner-btn-two__text">GET YOUR RECEIPT</span></span><span class="spinner-btn-two__glow"></span></button>
          </div>
          <div className="landing-pg-footer">
            <p className="landing-pg-footer-text">POWERED BY:&nbsp;</p>
            <a href="https://www.spotify.com" alt="Spotify Link"><img className="spotify-logo" width="100px" src={process.env.PUBLIC_URL + "/assets/spotify_logo.png"} alt="Spotify Logo" /></a>
          </div>
        </div>
      </div>
    ) 
  }
}

export default Landing;