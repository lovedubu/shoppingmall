import React, { useEffect, useState } from 'react'
import ProductCard from '../component/ProductCard'
import { Container, Row, Col } from "react-bootstrap"
import { useSearchParams } from 'react-router-dom'

const ProductAll = () => {

    const [productList, setProductList] = useState([])
    const [query] = useSearchParams()

    const getProducts = async () => {
        const searchQuery = query.get('q')

        let url = `https://my-json-server.typicode.com/lovedubu/shoppingmall`

        const response = await fetch(url)
        const data = await response.json()

        // 검색어가 있으면 상품 필터링
        if (searchQuery) {
            const filteredList = data.filter((product) =>
                product.title.toLowerCase().includes(searchQuery.toLowerCase())
            )

            setProductList(filteredList)
        } else {
            setProductList(data)
        }
    }

    useEffect(() => {
        getProducts()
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