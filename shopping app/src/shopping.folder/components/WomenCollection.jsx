import React from 'react'

const WomenCollection = (props) => {
    const gf = (props && props.ladiesFashion) || {}
  const title = gf.title || ''
  const images = [gf.image1, gf.image2, gf.image3, gf.image4, gf.image5, gf.image6,gf.image7,gf.image8].filter(Boolean)

  return (
    <div className='collectionSection'>
      <h2>{title}</h2>
      <div className='bannerBox'>
        <img src='Assets/LadiesBanner.gif' alt='Ladies Banner' />
      </div>

      <div className="womenImages">
        {images.map((src, i) => {
          let price = gf[`price${i+1}`]
          if (typeof price === 'string') {
            price = price.replace(/inr/i, '').trim()
          }
          return (
            <div className="product-card" key={i}>
              <img src={src || ''} alt={"Women's Fashion " + title} className={(src ? 'product-image' : 'product-image placeholder')} />
              <div className="price">{price ? `₹ ${price}` : ''}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default WomenCollection
