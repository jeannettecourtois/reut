import Footer from '../Components/Footer';
import Header from '../Components/Header';
import MainReserve from '../Components/MainReserve';
function HomeReserve(){
  return(
    <div className='dark:bg-black-2'>
    {/* <Header></Header> */}
    <Header></Header>
    <MainReserve></MainReserve>
    <Footer></Footer>
    </div>
  );
}
export default HomeReserve;