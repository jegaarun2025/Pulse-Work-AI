import Card from "./Cart"
function Watches(){
    return(
        <>
        <h1>Watches</h1>
       <div className="cont">
        
        <Card name ="Casio" image ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_GlRwTFYgomoGKUghz1S2CMuWdYXbSDGOz4YN1MDjCw&s=10" price="₹2,520"/>
        <Card name ="Titan"  image ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNx0R32k46jAl-xpE8Z1rJ_3EXcn8uZnUoQb4PNrQQlQ&s=10" price="₹15,995"/>
        <Card name="Timex" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4Sdpn1oVz3W0nMi1MGiKPdpwG5Ml4YWUf-NGKPmLC-A&s=10" price="₹4,481"/>
</div>
        </>
    )
}
export default Watches;