import LocationSelector from "./LocationSelector"

const TourismMapSection = () => {
    return (
        <section className="bg-gray-200 px-16 py-8 flex flex-col gap-4">
            <div className="text-green-700 text-4xl font-extrabold font-poppins">Interactive Tourism Map</div>
            <div className="flex flex-row gap-4 items-center justify-center">
                <div className="w-1/2 flex flex-col gap-4">
                    <LocationSelector />
                    <div className="bg-white flex justify-center rounded-lg flex-col gap-4 p-4">
                        <div className="text-xl font-semibold">Weather Information</div>
                        <div>current weather for the selected location</div>
                    </div>
                </div>
                <div className="bg-white w-full h-[330px] rounded-lg flex items-center justify-center">
                    <div className="text-xl">This is the mapbox</div>
                </div>
            </div>
        </section>
    )
}

export default TourismMapSection