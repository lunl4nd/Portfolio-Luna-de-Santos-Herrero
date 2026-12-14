import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout/Layout'
import './App.css'
import Home from './components/Home/Home'
import Projects from './components/Projects/Projects'
import ProjectDetail from './components/Projects/ProjectDetail'
import Documents from './components/Documents/Documents'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/documents" element={<Documents />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
