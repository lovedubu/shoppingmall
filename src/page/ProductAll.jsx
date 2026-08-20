import React, { useEffect, useState } from 'react'
import ProductCard from '../component/ProductCard'
import { Container, Row, Col } from "react-bootstrap"
import { useSearchParams } from 'react-router-dom'
import data from '../data/db.json'

const ProductAll = () => {

    const [productList, setProductList] = useState([])
    const [query] = useSearchParams()

    useEffect(() => {
        const searchQuery = query.get('q')

        if (searchQuery) {
            const filteredList = data.products.filter((product) =>
                product.title
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase())
            )

            setProductList(filteredList)
        } else {
            setProductList(data.products)
        }
    }, [query])

    return (
        <div>
            <Container>
                <Row>
                    {productList.map((menu) => (
                        <Col lg={3} key={menu.id}>
                            <ProductCard item={menu} />
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    )
}

export default ProductAll