import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Section.css';

const Section = () => {
  const [pexelsData1, setPexelsData1] = useState([]);
  const [pexelsData2, setPexelsData2] = useState([]);
  const [pexelsData3, setPexelsData3] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const API_KEY = 'oGJEb6sJMeZUUvtmLFPEn7AQMcAEshux7PJWbqpA6yVxyb2VDfC9Xi3e';

      try {
        const response1 = await axios.get(
          'https://api.pexels.com/v1/search?query=nature&per_page=100&page=2',
          {
            headers: { Authorization: API_KEY },
          }
        );

        const response2 = await axios.get(
          'https://api.pexels.com/v1/search?query=mountains&per_page=130&page=1',
          {
            headers: { Authorization: API_KEY },
          }
        );

        const response3 = await axios.get(
          'https://api.pexels.com/v1/search?query=beach&per_page=110&page=3',
          {
            headers: { Authorization: API_KEY },
          }
        );

        setPexelsData1(response1.data.photos);
        setPexelsData2(response2.data.photos);
        setPexelsData3(response3.data.photos);
      } catch (error) {
        console.error('Error fetching from Pexels:', error);
      }
    };

    getData();
  }, []);

  return (
    <section id="section">
      <div className="image-Wrapper">
        {/* Column 1: Nature */}
        <div className="img-col-1">
          {pexelsData1.map((item, index) => (
            <div key={index} className="img-container">
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                <img src={item.src.medium} alt={item.photographer} />
              </a>
            </div>
          ))}
        </div>

        {/* Column 2: Mountains */}
        <div className="img-col-2">
          {pexelsData2.map((item, index) => (
            <div key={index} className="img-container">
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                <img src={item.src.medium} alt={item.photographer} />
              </a>
            </div>
          ))}
        </div>

        {/* Column 3: Beach */}
        <div className="img-col-3">
          {pexelsData3.map((item, index) => (
            <div key={index} className="img-container">
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                <img src={item.src.medium} alt={item.photographer} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Section;
