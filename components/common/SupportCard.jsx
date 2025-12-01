import Link from "next/link";
const Card = ({ title, content, qid }) => {
    return (
        
        // <div className="bg-white shadow--2xl rounded-lg p-6 flex flex-col justify-between hover:shadow-3xl hover:scale-105 transition-all duration-300 min-h-[200px]">
            <div className="bg-white shadow-2xl rounded-lg p-6 flex flex-col justify-between hover:shadow-3xl hover:scale-105 transition-all duration-300 min-h-[200px]">
            <h3 className="text-center text-lg font-bold text-bluedark xl:text-xl mt-5">{title}</h3>
            <p  className="text-center mt-4 text-blue-500 hover:text-blue-700 font-normal shortText">{content}</p>
            <div className="flex justify-center mt-4">
            <Link href={`/sandbox?api=FAQ/${qid}`}>
            <button className="btn bg-bluedark hover:bg-bluelight py-2 px-7 rounded capitalize text-white disabled:opacity-50" href={`/sandbox?api=FAQ/${qid}`} >
             Read More
            </button>
            </Link>
            </div>

        </div>
    )
}

export default Card;