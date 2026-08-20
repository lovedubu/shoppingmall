import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Container, Row, Col } from 'react-bootstrap'
import data from '../data/db.json'

const ProductDetail = () => {
    const { id } = useParams()

    const [product, setProduct] = useState(null)
    const [selectedSize, setSelectedSize] = useState('')

    useEffect(() => {
        const selectedProduct = data.products.find(
            (item) => item.id === Number(id)
        )

        setProduct(selectedProduct)
    }, [id])

    if (!product) {
        return <div>Loading...</div>
    }

    return (
        <Container className="product-detail">
            <Row>

                <Col md={7} className="product-detail-img">
                    <img
                        src={product.img}
                        alt={product.title}
                    />
                </Col>

                <Col md={5} className="product-info">

                    <div className="product-badge">
                        {product.choice && <span>Choice</span>}
                        {product.new && <span>New</span>}
                    </div>

                    <h1>{product.title}</h1>

                    <h2>
                        ₩{product.price.toLocaleString()}
                    </h2>

                    <hr />

                    <div className="size-section">
                        <h5>Size</h5>

                        <div className="size-list">
                            {product.size.map((size) => (
                                <button
                                    key={size}
                                    className={
                                        selectedSize === size
                                            ? 'selected'
                                            : ''
                                    }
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