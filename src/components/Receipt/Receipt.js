import React from 'react';
import './Receipt.css';

class ComponentToPrint extends React.Component {
  render() {
    const currentDate = new Date();
    const formattedDate = currentDate.toLocaleString();

    return (
        <div className="receipt-container">
            <div className="top-info">
                <div>
                    <h3 style={{ textAlign: "center" }}>{this.props.username}'s Spotify Receipt</h3>
                    <p style={{ textAlign: "center" }}>Coded by Casey</p>
                    <p style={{ textAlign: "center" }}>@lorrainesdomain</p>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <p>{formattedDate}</p>
                    <p>-HERE-</p>
                </div>
            </div>
            <table className="receipt-table">
                <tbody>
                    {this.props.tracks.map((track) => (
                        <tr key={track.id}>
                            <td style={{ paddingLeft: "20px" }}>
                              {track.count}x
                            </td>
                            <td>
                              <a className="unformatted-link" href={track.url} alt="Song Link">
                                {track.name}
                                <br />
                                <em>{track.artist.name}</em>
                              </a>
                            </td>
                            <td style={{ textAlign: "end", paddingRight: "20px" }}>
                              ${track.cost}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {this.props.analysis.map((coupon, index) => (
                <div style={{ padding: '20px 20px 0px 20px', textAlign: 'center' }}>
                    <p style={{ marginBottom: '30px' }}>* * * * * * * * * * * * * * * * * *</p>
                    <div style={{ textAlign: 'center' }} key={index} dangerouslySetInnerHTML={{ __html: coupon.description }}></div>
                    {coupon.image && <div><br></br><img height="100px" style={{margin: '20px'}} src={process.env.PUBLIC_URL + "/assets/" + coupon.image} alt="Coupon" /></div>}
                </div>
            ))}
        </div>
    );
  }
}
  
export default ComponentToPrint;
