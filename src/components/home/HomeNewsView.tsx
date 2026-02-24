import React from 'react'
import { Link } from 'react-router-dom'

interface HomeNewsProps {
  news: any[]
}

const HomeNewsView = (props: HomeNewsProps) => {
  return (
    <div>
      <div className='home-section-title mb-2'>Últimas noticias</div>
      {props.news.length !== 0 && props.news.slice(0, 2).map((article, index) =>
        <div key={index} className='home-article-background w-100 mb-3' style={{ backgroundImage: `url(${article.image})` }}>
          <div className='home-article-title'>{article.title}</div>
          <div className='home-article-desc'>{article.description}</div>
          <Link to={`/article/${article.id}/${article.title.replaceAll(" ", "-")}`}>
            <button className='btn btn-met-dark mt-2'>Leer mas</button>
          </Link>
        </div>
      )}
    </div>
  )
}

export default HomeNewsView
