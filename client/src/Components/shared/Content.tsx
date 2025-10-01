import '../../index.css';

type TContentProps = {
  children?: React.ReactNode;
};

function Content(props: TContentProps) {
  const { children } = props;

  return <div className="flex flex-col gap-24 w-[960px] mt-14">{children}</div>;
}

export default Content;
