function Random(){ // Dynamic component!

    let Number = math.random()*10
    return 
    <h1 style={{'backgroundColor':'yellow'}}>
        Random Number : {math.round(Number)}
    </h1>
}

export default Random 