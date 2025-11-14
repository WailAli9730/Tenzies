export default function Face(props){
    const sty=props.dice.sel?{backgroundColor:"#59E391"}:{backgroundColor:"white"}
    return(
        <div className="dice-face" style={sty} onClick={()=>{
            props.hold(props.dice.id)
        props.setComplete(props.chekCompletd)}}>
            {props.dice.num}

        </div>
    )
}
