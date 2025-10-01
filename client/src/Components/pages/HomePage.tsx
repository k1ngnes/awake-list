import NavigationBar from '../widgets/NavigationBar.tsx';
import SearchBar from '../shared/SearchBar.tsx';
import Content from '../shared/Content.tsx';
import '../../index.css';
import SkeletonCarousel from '../widgets/SkeletonCarousel.tsx';
import { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const HomePage = () => {
  return (
    <SkeletonTheme baseColor="#f1d8b3" highlightColor="#f2e4ce">
      <NavigationBar />

      <div className="flex justify-center mt-8">
        <SearchBar />
      </div>

      <div className="flex justify-center">
        <Content>
          <SkeletonCarousel cards={3} />
        </Content>
      </div>
    </SkeletonTheme>
  );
};

export default HomePage;
