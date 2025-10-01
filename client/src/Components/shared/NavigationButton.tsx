import { Link } from 'react-router-dom';
import '../../index.css';

type TButtonProps = {
  link: string;
  text: string;
  newStyle?: string;
};

function NavigationButton(props: TButtonProps) {
  const { link, text, newStyle } = props;
  let style = 'h-[61px] text-4xl font-grover rounded-lg py-2 px-3 text-[#FFFFFF] bg-dark-peach';

  if (newStyle) {
    style = newStyle
  } 

  return (
    <button className={style}>
      <Link to={link}>{text}</Link>
    </button>
  );
}

export default NavigationButton;
