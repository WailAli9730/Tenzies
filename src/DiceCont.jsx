import Face from "./assets/Face";
export default function DiceCont(props) {
  return (
    <div className="numbers">
      {props.An.map((dice) => {
       return <Face dice={dice} setAn={props.setAn} An={props.An} key={dice.id} hold={props.hold} chekCompletd={props.chekCompletd} setComplete={props.setComplete}/>;
      })}
    </div>
  );
}
