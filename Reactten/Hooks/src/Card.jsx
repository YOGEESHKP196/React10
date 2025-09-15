import './Cards.css';
function Card({username,course}){
    return(
        <>
        <h1>Course Complited</h1>
        <div className="cardBox">
            <div className="username">
                <h3>{username}</h3>
            </div>
            <div className="cardCourses"></div>
            <ul>
                {
                    course.map((element,index)=>(
                        <li key={index}>{element}</li>
                    ))
                }
            </ul>
        </div>
        </>
    );
}
export default Card;