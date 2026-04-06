import { Outlet } from 'react-router-dom'
import Header from './header/Header..tsx'
import Footer from './footer/Footer'

export default function Layout() {
  return (
    <>
      <Header />
        <main className="">
          <Outlet />
        </main>
      <Footer />
    </>
  )
}