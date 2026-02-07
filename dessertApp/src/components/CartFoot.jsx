export default function CartFoot(){
    return (
        <>
            <div>
                <div className="flex justify-between my-4 item-center">
                    <p>Order Total</p>
                    <h1 className="font-bold text-2xl flex-end">$365</h1>
                </div>
                <button className="bg-gray-100 py-3 w-full rounded-2xl my-2">This is a <b>Carbon-neutral</b> delivery</button>
                <button className="bg-orange-500 py-3 w-full rounded-4xl my-2 text-white font-semibold">Confirm Order</button>
            </div>
        </>
    )
}