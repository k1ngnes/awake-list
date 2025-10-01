import NavigationButton from '../shared/NavigationButton';
import '../../index.css';

function NavigationBar() {
  const haveIdeaStyle =
    'h-[61px] text-4xl font-grover rounded-full py-2 px-3 text-[#FFFFFF] bg-[#dd8e5b]';

  return (
    <div className="flex flex-col items-center mt-1.5">
      <div className="mt-5 grid grid-cols-4 items-end gap-10">
        <div className="flex flex-col">
          <h1 className="text-6xl text-orange-peach font-grover">Awake List</h1>
          <NavigationButton
            link="createproject"
            text="I have an idea!"
            newStyle={haveIdeaStyle}
          />
        </div>
        <NavigationButton link="/projects" text="projects" />
        <NavigationButton link="/welcome" text="welcome" />
        <NavigationButton link="/signin" text="log in" />
      </div>
    </div>
  );
}

export default NavigationBar;
