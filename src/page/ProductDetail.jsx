import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Container, Row, Col, Button } from 'react-bootstrap'

const ProductDetail = () => {
  let { id } = useParams()
  const [product, setProduct] = useState(null)
  const [selectedSize, setSelectedSize] = useState('')

  const getProductDetail = async () => {
    let url = `https://my-json-server.typicode.com/lovedubu/shoppingmall`
    let response = await fetch(url)
    let data = await response.json()
    setProduct(data)
  }

  useEffect(() => {
    getProductDetail()
  }, [id])

  if (!product) {
    return <div>Loading...</div>
  }

  return (
    <Container className="product-detail">
      <Row>
        {/* 상품 이미지 */}
        <Col md={7} className="product-detail-img">
          <img src={product.img} alt={product.title} />
        </Col>

        {/* 상품 정보 */}
        <Col md={5} className="product-info">

          <div className="product-badge">
            {product.choice && <span>Choice</span>}
            {product.new && <span>New</span>}
          </div>

          <h1>{product.title}</h1>

          <h2>₩{product.price.toLocaleString()}</h2>

          <hr />

          <div className="size-section">
            <h5>Size</h5>

            <div className="size-list">
              {product.size.map((size) => (
                <button
                  key={size}
                  className={selectedSize === size ? 'selected' : ''}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button className="add-cart">
            ADD TO BAG
          </button>

        </Col>
      </Row>
    </Container>
  )
}

export default ProductDetail