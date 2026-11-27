function Cart(props){
    console.log(props)
    return (
        <>
        <div className="box">  
            <h2>{props.name}</h2>
            <img src={props.image} alt=""/>
            <h2>{props.price}</h2>
        </div>
        </>
    )
}
export default Cart;