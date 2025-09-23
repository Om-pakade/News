import axios from "axios";
import { useEffect, useState } from "react";

export function News() {
  const [newsData, setNewsData] = useState([]);

  async function loadNews() {
    try {
      let response = await axios.get(
        "https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=1e2d413cf97d42d7b3d9460a9141d0ff"
      );
      setNewsData(response.data.articles);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    loadNews();
  }, []);

  return (
    <div className="news-container">
      <h1>Top Headlines</h1>
      <div className="news-grid">
        {newsData.map((item, index) => (
          <div className="news-card" key={index}>
            {item.urlToImage && <img src={item.urlToImage} alt={item.title} />}
            <div className="news-content">
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <a href={item.url} target="_blank" rel="noreferrer">
                Read More...
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
