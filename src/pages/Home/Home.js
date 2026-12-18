import React, { Component } from 'react';
import ReactToPrint from 'react-to-print';
import './Home.css';
import Logout from '../../components/Logout/Logout';
import ComponentToPrint from '../../components/Receipt/Receipt';
import Spotify from '../../util/Spotify';
import Analysis from '../../util/Analysis';

class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      tracks: [],
      analysis: [],
      username: "",
      isLoading: true,
    };
    this.printRef = React.createRef();
  }

  async componentDidMount() {
    try {
      const tracks = await Spotify.getRecentlyPlayedTracks();
      const analysis = await Analysis.analyzeTracks(tracks);
      const username = await Spotify.getUsername();
      this.setState({ tracks, analysis, username, isLoading: false });
    } catch (error) {
      console.log(error);
    }
  }

  handlePrintComplete = () => {
    console.log('Receipt printed!');
  };

  render() {
    const { tracks, analysis, username, isLoading } = this.state;

    return (
      <div className="home-pg-content">
        <div className="home-pg-header">
            <Logout />
        </div>
        {isLoading ? (
          <div className="loading-block">
            <p style={{height: '30px'}}><span className="loader"></span></p>
            <p className="loading-text">LOADING...</p>
          </div>
        ) : (
          <div className="home-pg-row">
            <div className="home-pg-text">
              <p className="home-pg-title">
                THANK YOU FOR SHOPPING.
              </p>
              <p className="home-pg-description">
                This site is intended to be part of a physical installation, where you can click print below to receive a physical copy.
              </p>
              <p className="home-pg-description">
                If you happen to have a receipt printer, feel free to still click print! If not, enjoy your digital receipt below.
              </p>
              <ReactToPrint
                trigger={() => <button class="spinner-btn"><span class="spinner-btn__content"><span class="spinner-btn__text">PRINT</span></span><span class="spinner-btn__glow"></span></button>}
                content={() => this.printRef.current}
                onAfterPrint={this.handlePrintComplete}
              />
            </div>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginLeft: '100px', marginRight: '100px', flexShrink: '0'}}>
              <div className="receipt-web-view">
                <ComponentToPrint
                  ref={this.printRef}
                  tracks={tracks}
                  analysis={analysis}
                  username={username}
                />
              </div>
            </div>
          </div>
        )}
        <div className="home-pg-footer">
          <p className="home-pg-footer-txt">POWERED BY:&nbsp;</p>
          <a href="https://www.spotify.com" alt="Spotify Link"><img className="spotify-logo" width="100px" src={process.env.PUBLIC_URL + "/assets/spotify_logo.png"} alt="Spotify Logo" /></a>
        </div>
      </div>
    );
  }
}

export default Home;
