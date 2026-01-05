import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';


export default function Nav() {
   
  return (
    <>
    <Navbar className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home" className='text-danger fw-bolder '>To Do Application</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse className="justify-content-end">
          <Navbar.Text className='text-success'>
            Don't Forget To Smile Today! 😊
          </Navbar.Text>
        </Navbar.Collapse>
      </Container>
    </Navbar>
         
    </>
  )
}
