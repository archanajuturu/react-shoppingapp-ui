import React from 'react'

function Collections(props) {
  const gf = (props && props.gentsFashion) || {}
  const title = gf.title || ''
  const images = [gf.image1, gf.image2, gf.image3, gf.image4, gf.image5, gf.image6,gf.image7,gf.image8].filter(Boolean)

  return (
    <div className="collectionSection">
      <h2>{title}</h2>
      <div className="menImages">
        {[1,2,3,4,5,6,7,8].map(function(i){
          const src = gf[`image${i}`]
          let price = gf[`price${i}`]
          if (typeof price === 'string') {
            price = price.replace(/inr/i, '').trim()
          }
          const isGents = String(title).toLowerCase().includes('gent')
          const cropClass = isGents ? (i % 2 === 1 ? 'product-top' : 'product-bottom') : ''
          const classes = ['product-image', cropClass, src ? '' : 'placeholder'].filter(Boolean).join(' ')
          return (
            <div className="product-card" key={i}>
              <img src={src || ''} alt={"Men's Fashion " + title} className={classes} />
              <div className="price">{price ? `₹ ${price}` : ''}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Collections
