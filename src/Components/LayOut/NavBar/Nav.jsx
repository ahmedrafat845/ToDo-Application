import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import style from "./nav.module.css"


export default function Nav() {
   
  return (
    <>
    <Navbar className={`${style.nav} bg-body-tertiary position-fixed top-0 start-0 end-0 z-3`}>
      <Container>
        <Navbar.Brand href="#home" className={`${style.headText}`}>Todo Application</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse className="justify-content-end">
          {/* <Navbar.Text className='text-success'>
            Don't Forget To Smile Today! 😊
          </Navbar.Text> */}
        </Navbar.Collapse>
      </Container>
    </Navbar>
         
    </>
  )
}
