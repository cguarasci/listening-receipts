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
      <div style={{background: 'radial-gradient(circle at center bottom, rgb(43 255 0 / 50%) 0%, rgb(0 255 15 / 0%) 70%), linear-gradient(rgb(21, 21, 21) 0%, rgb(26, 26, 26) 100%)'}}>
        <div className='home-page-header'>
            <Logout />
        </div>
        {isLoading ? (
          <div style={{alignContent: 'center', height: '80vh'}}>
            <p style={{height: '30px'}}><span className="loader"></span></p>
            <p style={{color: 'white', margin:'100px', fontFamily:'GothamBold', fontWeight:'1000', fontSize:'28px', textAlign: 'center'}}>LOADING...</p>
          </div>
        ) : (
          <div className="home-page-row">
            <div className="home-page-text">
              <p className="home-page-title">
                THANK YOU FOR SHOPPING.
              </p>
              <p className="home-page-description">
                This site is intended to be part of a physical installation, where you can click print below to receive a physical copy.
              </p>
              <p className="home-page-description">
                If you happen to have a receipt printer, feel free to still click print! If not, enjoy your digital receipt below.
              </p>
              <ReactToPrint
                trigger={() => <button class="spinner-btn"><span class="spinner-btn__content"><span class="spinner-btn__text">PRINT</span></span><span class="spinner-btn__glow"></span></button>}
                content={() => this.printRef.current}
                onAfterPrint={this.handlePrintComplete}
              />
            </div>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              marginLeft: '100px',
              marginRight: '100px',
              flexShrink: 0
            }}>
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
        <div style={{marginTop: '30px', display: 'flex', fontWeight:'1000', flexDirection: 'column', alignItems: 'center'}}>
          <p style={{fontFamily: 'GothamBold', fontSize: '12px'}}>POWERED BY:&nbsp;</p>
          <a href="https://www.spotify.com" alt="Spotify Link"><img className="spotify-logo" width="100px" src={process.env.PUBLIC_URL + "/assets/spotify_logo.png"} alt="Spotify Logo" /></a>
        </div>
      </div>
    );
  }
}

export default Home;
