import React from 'react'
import Increase from './components/Increase'
import UserList from './components/UserList'
import LoginForm from './components/LoginForm'
import ColorPicker from './components/ColorPicker'
import InputText from './components/InputText'
import InputRadio from './components/InputRadio'
import TodoList from './components/TodoList'
import Login from './components/Login'

export default function App() {
  return (
    <div>
      <Increase></Increase>
      <hr />
      <UserList></UserList>
      <hr />
      <LoginForm></LoginForm>
      <hr />
      <ColorPicker></ColorPicker>
      <hr />
      <InputText></InputText>
      <hr />
      <InputRadio></InputRadio>
      <hr />
      <TodoList></TodoList>
      <hr />
      <Login></Login>
    </div>
  )
}
