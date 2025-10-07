import { Calendar22 } from "./DatePicker"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

function SelectDemo() {
    return (
        <Select>
            <SelectTrigger className="w-full bg-white">
                <SelectValue placeholder="Select Destination Type" />
            </SelectTrigger>
            <SelectContent>
                {/* <SelectGroup> */}
                {/* <SelectLabel>Fruits</SelectLabel> */}
                <SelectItem value="apple">Nature</SelectItem>
                <SelectItem value="banana">Culture</SelectItem>
                <SelectItem value="blueberry">Adventure</SelectItem>
                {/* <SelectItem value="grapes">Grapes</SelectItem> */}
                {/* <SelectItem value="pineapple">Pineapple</SelectItem> */}
                {/* </SelectGroup> */}
            </SelectContent>
        </Select>
    )
}

const ItineraryPlanner = () => {
    return (
        <div className="w-full flex flex-col gap-4 bg-gray-200 p-4 rounded-lg border border-black">
            <div className="text-xl font-semibold">Plan Your Perfect Trip</div>
            <div className="flex flex-row justify-evenly gap-4">
                <div className="w-1/2 flex flex-col gap-1">
                    <div>Start Date</div>
                    <div><Calendar22 /></div>
                </div>
                <div className="w-1/2 flex flex-col gap-1">
                    <div>End Date</div>
                    <div><Calendar22 /></div>
                </div>
            </div>
            <div>
                <div>Budget</div>
                <Input type="number" className="bg-white" />
            </div>
            <div>
                <div>Preferences</div>
                <div><SelectDemo /></div>
            </div>
            <div>
                <Button className="w-full">Generate AI Iterinary</Button>
            </div>
        </div>
    )
}

const ItinerarySection = () => {
    return (
        <section className="px-16 py-8 flex flex-col gap-4">
            <div className="text-green-700 text-4xl font-extrabold font-poppins">AI Itinerary Planner</div>
            <div className="flex flex-row gap-4">
                <div className="w-1/2"><ItineraryPlanner /></div>
                <div className="w-1/2 bg-gray-200 flex items-center justify-center rounded-lg border border-black">
                    <div>
                        This is the Itinerary real Output
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ItinerarySection