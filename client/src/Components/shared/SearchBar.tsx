import { AiOutlineSearch } from 'react-icons/ai';
import '../../index.css';

function SearchBar() {
  return (
    <div className=" bg-search-peach rounded-full p-[5px]">
      <form className="w-[960px] relative">
        <div className="flex gap-[10px] relative">
          <button className="hover:cursor-pointer flex items-center justify-center h-[30px] w-[30px] bg-search-darker-peach rounded-full">
            <AiOutlineSearch />
          </button>
          <input
            type="search"
            placeholder="...Rogue like may be?"
            className="w-full rounded-full px-7 py-0.5 bg-search-brown font-search-text font-grover"
          />
        </div>
      </form>
    </div>
  );
}

export default SearchBar;
