export default function CartItem(cartDetails){
    const {desertName, desertQ, desertPrice, desertTotal} = cartDetails
    return(
        <>
            <div>
                <div>
                    <h3 className="text-lg font-semibold">{desertName}</h3>
                    <div className="flex gap-4 border-gray-400 border-b-1">
                        <p className="text-orange-500 font-semibold">{desertQ}</p>
                        <p className="font-semibold text-gray-500">@{desertPrice}</p>
                        <p className="font-semibold">${desertTotal}</p>
                    </div>
                </div>
            </div>
        </>
    )
}