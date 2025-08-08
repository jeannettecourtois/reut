import Footer from '../Components/Footer';
import Header from '../Components/Header';
import Main from '../Components/Main';

function Home(){
  return(
    <div className='dark:bg-black-2'>
    {/* <Header></Header> */}
    <Header></Header>
    <Main></Main>
    <Footer></Footer>
    </div>
  );
}
export default Home;


