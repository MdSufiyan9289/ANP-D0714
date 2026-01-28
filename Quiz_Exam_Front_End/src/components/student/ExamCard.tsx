import { Link } from 'react-router-dom'
import formatDate from '../../utility/DateUtility'

const ExamCard = ({exam}:any) => {
  return (
    <div className=' flex flex-col gap-4 bg-white rounded-lg items-center px-8 pb-5 pt-1 shadow-lg '>
      <div className='flex justify-center items-center gap-2 self-start'>
         <img className='w-24 h-15' src={exam?.thumbnail} alt="exam" />
         <h3 className='pt-1 text-xl  font-semibold'>{exam?.title}</h3>
      </div>
      <h4 className='text-center text-gray-400'>
        Available till {formatDate(exam?.dateOfInactive)}
      </h4>
      <h4 className='text-gray-400'>{"->"} Duration {exam?.duration} minutes</h4>
       <Link to={`/exam/instructions/${exam?.id}`} className='bg-pinegreen-800 rounded-lg text-white px-10 py-2 hover:bg-pinegreen-900'>Start Exam</Link>
    </div>
  )
}

export default ExamCard
