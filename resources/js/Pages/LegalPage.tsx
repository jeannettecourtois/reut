import Legal from "@/Components/Legal";
import Header from "@/Components/Header";
import Footer from "@/Components/Footer";

const LegalPage = () => {
    return (
        <>
            <div className="dark:bg-black-2">
                <Header></Header>
                <Legal></Legal>
                <Footer></Footer>
            </div>
        </>
    );
};

export default LegalPage;
