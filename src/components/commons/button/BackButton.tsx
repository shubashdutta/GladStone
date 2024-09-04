import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa'; // Optional: to add a back arrow icon

const BackButton = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1); // Navigate to the previous page
  };

  return (
    <button
      onClick={handleBack}
      className="flex items-center gap-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-md"
    >
      <FaArrowLeft /> {/* Optional: to add a back arrow icon */}
      Back
    </button>
  );
};

export default BackButton;
