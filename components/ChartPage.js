export default function ChartPage({ latestTime, latestNumber, latestRed, year, data, redNumbers }) {
  const isRed = (num, forcedRed) => forcedRed || redNumbers.includes(num);

  return (
    <div className="container">
      <link rel="stylesheet" href="/style.css" />
      <div className="header">
        <h1>
          <img src="/img/laxmi2.gif" alt="Logo" />{' '}
          <span style={{ position: 'relative', top: '-30px' }}>BhawaniLottery.com</span>{' '}
          <img src="/img/laxmi2.gif" alt="Logo" />
        </h1>
      </div>
      <div style={{ clear: 'both' }}></div>
      <br />
      <div className="header" style={{ color: 'red' }}>
        <center>
          <p>
            Latest Results:- <span style={{ fontSize: '14px' }}>Time: <span style={{ color: '#f5cc02' }}>{latestTime}</span></span><br />
            <span style={{ fontSize: '40px' }}>
              Number: <span style={{ color: isRed(latestNumber, latestRed) ? '#FF0000' : '#f5cc02', fontWeight: 'bold' }}>{latestNumber}</span>
            </span>
          </p>
        </center>
      </div>
      <div className="middle">
        <div className="result-by-year">
          <div className="headings">
            <h2 align="center" style={{ position: 'relative', top: '-5px' }}>
              <a href="/"><img src="/img/back.png" width="50" style={{ position: 'relative', top: '5px' }} alt="Back" /> Back</a>
            </h2>
          </div>
          <center>
            <table border="2" cellPadding="2" cellSpacing="2">
              <tbody>
                <tr>
                  <th colSpan="4">Panel Chart {year}</th>
                </tr>
                <tr>
                  <th>Date</th>
                  <th>Day</th>
                  <th>Time</th>
                  <th>Number</th>
                </tr>
                {data.map((row, i) => (
                  <tr key={i}>
                    <td>{row.date}</td>
                    <td>{row.day}</td>
                    <td>{row.time}</td>
                    <td align="center" style={isRed(row.number, row.red) ? { color: '#FF0000', fontWeight: 'bold' } : {}}>
                      {row.number}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </center><br />
        </div>
      </div>
    </div>
  );
}
