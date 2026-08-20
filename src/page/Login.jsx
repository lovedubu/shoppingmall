import React, { useState } from 'react'
import { Container, Form, Button } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'

const Login = ({setAuthenticate}) => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = (event) => {
    event.preventDefault()

    console.log('Email:', email)
    console.log('Password:', password)
    setAuthenticate(true)
    navigate("/")
  }

  return (
    <Container style={{ maxWidth: '500px', marginTop: '100px' }}>
      <h2 className="text-center mb-4">로그인</h2>

      <Form onSubmit={handleLogin}>

        <Form.Group className="mb-3">
          <Form.Label>이메일</Form.Label>
          <Form.Control
            type="email"
            placeholder="이메일을 입력하세요"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>비밀번호</Form.Label>
          <Form.Control
            type="password"
            placeholder="비밀번호를 입력하세요"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </Form.Group>

        <Button
          variant="dark"
          type="submit"
          className="w-100"
        >
          로그인
        </Button>

      </Form>
    </Container>
  )
}

export default Login