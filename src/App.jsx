// Named Import
import {
  NavBar,
  HeroSection,
  Footer
} from "./components/WebSection";

// Default Import
import ArticleSection from "./components/ArticleSection";

function App() {
  return (
    <div>
      <NavBar />
      <HeroSection />
      <ArticleSection />
      <Footer />
    </div>
  );
}

export default App;