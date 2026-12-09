import {books} from "./data.js";
import Book from "./Book";
function BookList(){
     return <>
     <ul>
        {
            books.map((item)=> <Book {...item}/>)
        }
     </ul>
     </>
};
export default BookList