function Theme({ name, color, setThemeColor }){
    return(
        <>
        
                            <button onClick={() => setThemeColor(color)} className="text-black text-left bg-gray-200 px-3 py-1 hover:bg-gray-300 rounded-md">
                               {name}
                            </button>
        </>
    )
}

export default Theme