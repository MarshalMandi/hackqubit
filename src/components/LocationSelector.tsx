import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Button } from "./ui/button"

function SelectScrollable() {
    return (
        <Select>
            <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a tourist location" />
            </SelectTrigger>
            <SelectContent>
                {/* Ranchi */}
                <SelectGroup>
                    <SelectLabel>Ranchi</SelectLabel>
                    <SelectItem value="rock-garden">Rock Garden</SelectItem>
                    <SelectItem value="tagore-hill">Tagore Hill</SelectItem>
                    <SelectItem value="hundru-falls">Hundru Falls</SelectItem>
                    <SelectItem value="patratu-valley">Patratu Valley</SelectItem>
                </SelectGroup>

                {/* Jamshedpur (East Singhbhum) */}
                <SelectGroup>
                    <SelectLabel>Jamshedpur (East Singhbhum)</SelectLabel>
                    <SelectItem value="jubilee-park">Jubilee Park</SelectItem>
                    <SelectItem value="dalma-wildlife">Dalma Wildlife Sanctuary</SelectItem>
                    <SelectItem value="dimna-lake">Dimna Lake</SelectItem>
                </SelectGroup>

                {/* Hazaribagh */}
                <SelectGroup>
                    <SelectLabel>Hazaribagh</SelectLabel>
                    <SelectItem value="hazaribagh-lake">Hazaribagh Lake</SelectItem>
                    <SelectItem value="hazaribagh-national-park">Hazaribagh National Park</SelectItem>
                    <SelectItem value="canary-hill">Canary Hill</SelectItem>
                </SelectGroup>

                {/* Dhanbad */}
                <SelectGroup>
                    <SelectLabel>Dhanbad</SelectLabel>
                    <SelectItem value="maithon-dam">Maithon Dam</SelectItem>
                    <SelectItem value="panchet-dam">Panchet Dam</SelectItem>
                    <SelectItem value="topchanchi-lake">Topchanchi Lake</SelectItem>
                </SelectGroup>

                {/* Deoghar */}
                <SelectGroup>
                    <SelectLabel>Deoghar</SelectLabel>
                    <SelectItem value="baba-dham">Baidyanath Jyotirlinga (Baba Dham)</SelectItem>
                    <SelectItem value="naulakha-mandir">Naulakha Mandir</SelectItem>
                    <SelectItem value="trikut-parvat">Trikut Parvat</SelectItem>
                </SelectGroup>

                {/* Giridih */}
                <SelectGroup>
                    <SelectLabel>Giridih</SelectLabel>
                    <SelectItem value="parasnath-hill">Parasnath Hill (Shikharji)</SelectItem>
                    <SelectItem value="khandoli-dam">Khandoli Dam</SelectItem>
                </SelectGroup>

                {/* Palamu */}
                <SelectGroup>
                    <SelectLabel>Palamu</SelectLabel>
                    <SelectItem value="palamu-fort">Palamu Fort</SelectItem>
                    <SelectItem value="betla-national-park">Betla National Park</SelectItem>
                </SelectGroup>

                {/* Dumka */}
                <SelectGroup>
                    <SelectLabel>Dumka</SelectLabel>
                    <SelectItem value="maluti-temples">Maluti Temples</SelectItem>
                    <SelectItem value="massanjore-dam">Massanjore Dam</SelectItem>
                </SelectGroup>

                {/* Latehar */}
                <SelectGroup>
                    <SelectLabel>Latehar</SelectLabel>
                    <SelectItem value="netarhat">Netarhat (Queen of Chotanagpur)</SelectItem>
                    <SelectItem value="upper-ghaghri-falls">Upper Ghaghri Falls</SelectItem>
                </SelectGroup>

                {/* Sahibganj */}
                <SelectGroup>
                    <SelectLabel>Sahibganj</SelectLabel>
                    <SelectItem value="rajmahal-hills">Rajmahal Hills</SelectItem>
                    <SelectItem value="sahibganj-ghat">Sahibganj Ghat</SelectItem>
                </SelectGroup>

                {/* Godda */}
                <SelectGroup>
                    <SelectLabel>Godda</SelectLabel>
                    <SelectItem value="lalmatia-mines">Lalmatia Mines</SelectItem>
                </SelectGroup>

                {/* Pakur */}
                <SelectGroup>
                    <SelectLabel>Pakur</SelectLabel>
                    <SelectItem value="pakur-black-stone-mines">Black Stone Mines</SelectItem>
                </SelectGroup>

                {/* Chatra */}
                <SelectGroup>
                    <SelectLabel>Chatra</SelectLabel>
                    <SelectItem value="bhadrakali-temple">Bhadrakali Temple</SelectItem>
                </SelectGroup>

                {/* Gumla */}
                <SelectGroup>
                    <SelectLabel>Gumla</SelectLabel>
                    <SelectItem value="nagpheni-falls">Nagpheni Falls</SelectItem>
                </SelectGroup>

                {/* Simdega */}
                <SelectGroup>
                    <SelectLabel>Simdega</SelectLabel>
                    <SelectItem value="ramrekha-dham">Ramrekha Dham</SelectItem>
                    <SelectItem value="kelaghagh-dam">Kelaghagh Dam</SelectItem>
                </SelectGroup>

                {/* Lohardaga */}
                <SelectGroup>
                    <SelectLabel>Lohardaga</SelectLabel>
                    <SelectItem value="lalgutwa-falls">Lalgutwa Falls</SelectItem>
                </SelectGroup>

                {/* Bokaro */}
                <SelectGroup>
                    <SelectLabel>Bokaro</SelectLabel>
                    <SelectItem value="bokaro-steel-plant">Bokaro Steel Plant</SelectItem>
                    <SelectItem value="city-park">City Park</SelectItem>
                </SelectGroup>

                {/* Khunti */}
                <SelectGroup>
                    <SelectLabel>Khunti</SelectLabel>
                    <SelectItem value="angrabadi-temple">Angrabadi Temple</SelectItem>
                    <SelectItem value="udaipur-hill">Udaipur Hill</SelectItem>
                </SelectGroup>

                {/* West Singhbhum */}
                <SelectGroup>
                    <SelectLabel>West Singhbhum</SelectLabel>
                    <SelectItem value="saraikela-palace">Saraikela Palace</SelectItem>
                    <SelectItem value="sita-falls">Sita Falls</SelectItem>
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}


const LocationSelector = () => {
    return (
        <div className="flex flex-col p-4 gap-4 rounded-lg bg-white">
            <div className="text-xl font-semibold">Map Filters</div>
            <div>Choose Your Destination</div>
            <SelectScrollable />
            <Button>Update Map</Button>
        </div>
    )
}

export default LocationSelector