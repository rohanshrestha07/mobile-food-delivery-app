import { useLocalSearchParams, usePathname } from "expo-router";
import { useState } from "react";
import { Image, TextInput, TouchableOpacity, View } from "react-native";
import icons from "../../constants/icons";
// import { useDebouncedCallback } from 'use-debounce';

const Search = () => {
    const path = usePathname();
    const params = useLocalSearchParams<{ query?: string }>();
    const [searchQuery, setSearchQuery] = useState(params.query);

    // const debouncedSearch = useDebouncedCallback(
    //     (text: string) => router.setParams(
    //         { query: text }
    //     ), 500);

    const handleSearch = (query: string) => {
        // setSearchQuery(query);
        // debouncedSearch(query);
    };

    return (
        <View className="flex flex-row items-center justify-between w-full px-4 rounded-3xl bg-gray-50 border border-gray-100 mt-5 py-2 shadow-md shadow-dark-100/70">
            <View className="flex-1 flex flex-row items-center justify-start z-50">
                <Image source={icons.search} className="size-5" />
                <TextInput
                    value={searchQuery}
                    onChangeText={handleSearch}
                    placeholder="Search"
                    className="text-sm font-quicksand text-dark-100 ml-2 flex-1"
                />
            </View>

            <TouchableOpacity className="">
                <Image source={icons.filter} className="size-5" tintColor="#000000" />
            </TouchableOpacity>
        </View>
    );
};

export default Search;
