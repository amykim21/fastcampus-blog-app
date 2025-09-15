import Footer from "components/Footer";
import Header from "components/Header";
import PostDetail from "components/PostDetail";

export default function PostPage() {
    // <></> is shorthand for <React.Fragment></React.Fragment>
    return (
        <> 
        <Header/>
        <PostDetail/>
        <Footer/>
        </>
    );
}