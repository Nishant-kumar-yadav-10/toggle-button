import React from 'react'
import { useContext } from 'react'
import {ThemeContext} from './ThemeContext.jsx'
import './ThemeSwitcher.css'

const ThemeSwitcher = () => {
    const {isDark,ToggleTheme}=useContext(ThemeContext);
  return (
    <button className={`btn ${isDark ? 'dark' : 'light'}`} onClick={ToggleTheme}>Switch Theme {isDark?"Light":"Dark"}</button>
  )
}

export default ThemeSwitcher