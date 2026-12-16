import React, { Component } from 'react';
import { withRouter } from 'react-router-dom';
import './Landing.css';

class Landing extends Component {
    render() {

    return (
      <div style={{height: '106vh', background: 'radial-gradient(circle at center bottom, rgb(43 255 0 / 50%) 0%, rgb(0 255 15 / 0%) 70%), linear-gradient(rgb(21, 21, 21) 0%, rgb(26, 26, 26) 100%)'}}>
        <div className="landing-page-column">
          <div className="landing-page-text">
            <p className="landing-page-title">
              SPOTIFY RECEIPTS
            </p>
            <p className="landing-page-description">
              Your listening history is Wrapped and you're ready to go... Ready for your receipt?
            </p>
            <p className="landing-page-description">
              Your print will show you your last 25 ordered songs, around how much you made the artist per play, and maybe even give you some coupons for next time based on your purchase.
            </p>
            <button className='spinner-btn-two' onClick={() => {window.location.assign('/home');}}><span class="spinner-btn-two__content"><span class="spinner-btn-two__text">GET YOUR RECEIPT</span></span><span class="spinner-btn-two__glow"></span></button>
          </div>
          <div style={{display: 'flex', fontWeight:'1000', flexDirection: 'column', alignItems: 'center'}}>
            <p style={{fontFamily: 'GothamBold', fontSize: '12px'}}>POWERED BY:&nbsp;</p>
            <a href="https://www.spotify.com" alt="Spotify Link"><img className="spotify-logo" width="100px" src={process.env.PUBLIC_URL + "/assets/spotify_logo.png"} alt="Spotify Logo" /></a>
          </div>
        </div>
      </div>
    ) 
  }
}

export default Landing;