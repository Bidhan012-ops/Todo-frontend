import Item from "./Item";
function Stask({Itemlist,onclick}) {
 
  return <>
  {Itemlist.map(item=>(
  <Item onclick={onclick} key={item.task} item={item}></Item>
  ))}
  </>
}
export default Stask;
