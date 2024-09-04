interface InputTitleProps {
  title: string;
}
const InputTitle: React.FC<InputTitleProps> = ({ title }) => {
  return <div className="font-medium text-sm pb-2">{title}</div>;
};

export default InputTitle;
