import Card from "./Card.jsx";
function User(props){
    return(
        <>
        <h1>This is User Information</h1>
        <h1>{props.user_info.name}</h1>
        
        <Card course={props.user_info.course} username={props.user_info.username}/>
        </>
    );
}
export default User;