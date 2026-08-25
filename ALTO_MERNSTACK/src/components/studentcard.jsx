import StudentCard from "../App"

function studcard({name,age,studnum,gender,course,section}) {
    return(
        <div> 
            <p className="text-xl">Name: {name} </p>
            <p className="text-xl">Age: {age} </p>
            <p className="text-xl">Student Number: {studnum} </p>
            <p className="text-xl">Gender: {gender} </p>
            <p className="text-xl">Course: {course} </p>
            <p className="text-xl">Section: {section} </p>
        </div>
    )
}
export default studcard;