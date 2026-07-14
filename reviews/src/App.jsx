import { useState } from "react";
import people from "./components/data";
import { FaChevronLeft, FaChevronRight, FaQuoteRight } from "react-icons/fa";

const App = () => {
  const [index, setIndex] = useState(0);
  const { name, job, image, text } = people[index];

  const checkNumber = (number) => {
    if (number > people.length - 1) {
      return 0;
    }
    if (number < 0) {
      return people.length - 1;
    }
    return number;
  };

  const nextPerson = () => {
    setIndex(() => {
      let newIndex = index - 1;
      return checkNumber(newIndex);
    });
  };

  const prevPerson = () => {
    setIndex((index) => {
      let newIndex = index - 1;
      return checkNumber(newIndex);
    });
  };

  const randomPerson = () => {
    let randomNumber = Math.floor(Math.random() * people.length);
    if (randomNumber === index) {
      randomNumber = index + 1;
    }
    setIndex(checkNumber(randomNumber));
  };

  return (
    <main className="min-h-screen grid place-items-center">
      <article className="w-[90vw] max-w-150 bg-white px-8 py-6 rounded shadow-md transition-all duration-300 ease-in-out text-center hover:shadow-xl">
        <div className="img-container">
          <img src={image} alt={name} className="w-full h-full block object-cover rounded-full relative" />
          <span className="quote-icon">
            <FaQuoteRight />
          </span>
        </div>
        <h4 className="mb-2">{name}</h4>
        <p className="mb-4 uppercase text-[#09028c] text-[1rem] font-semibold">{job}</p>
        <p className="info">{text}</p>
        <div className="mb-4 mt-6">
          <button className="text-[#3c3799] text-[1.25rem] bg-transparent border-transparent my-0 mx-2 transition-[0.3s ease-in-out all] cursor-pointer hover:text-[#645cff]" onClick={prevPerson}>
            <FaChevronLeft />
          </button>
          <button className="text-[#3c3799] text-[1.25rem] bg-transparent border-transparent my-0 mx-2 transition-[0.3s ease-in-out all] cursor-pointer hover:text-[#645cff]" onClick={nextPerson}>
            <FaChevronRight />
          </button>
        </div>
        <button className="btn btn-hipster font-semibold" onClick={randomPerson}>
          surprise me
        </button>
      </article>
    </main>
  );
};

export default App;
