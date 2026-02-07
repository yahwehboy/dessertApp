export default function DessertCard(desertDetails){
    const {desertImg, desertShort, desertName, desertPrice} = desertDetails
    return(
        <>
            <div className="group relative max-w-sm overflow-hidden rounded-2xl bg-white shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-2sm">
                <div className="h-64 w-full overflow-hidden group-hover:border-orange-500 rounded-t-2xl hover:border-2">
                    <img src={desertImg} alt="#" className="h-full w-full object-cover overflow-hidden"/>
                    <div className="absolute inset-0 top-33 flex items-center justify-center ">
                        <button className="bg-white border-2 border-orange-500 rounded-full px-4 py-2 text-sm font-medium text-orange-500 transition-colors hover:bg-orange-600 hover:text-white">Add to Cart</button>
                    </div>
                </div>
                
                <div className="p-5">
                    <p className="text-xl text-gray-600">{desertShort}</p>
                    <h3 className="text-xl font-bold">{desertName}</h3>
                    <p className="text-xl font-semibold text-orange-700">${desertPrice.toFixed(2)}</p>
                </div>
            </div>
        </>
    )
}