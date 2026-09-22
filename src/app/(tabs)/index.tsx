import { CategoryCard } from "@/components/CategoryCard";
import { ItemCard } from "@/components/ItemCard";
import Search from "@/components/Search";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  CATEGORIES_FILTER,
  images,
  POPULAR_ITEMS
} from "../../../constants";
import icons from "../../../constants/icons";

export default function Index() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <FlatList
        data={POPULAR_ITEMS}
        numColumns={2}
        columnWrapperStyle={{ gap: 12 }}
        renderItem={({ item }) => (
          <View className="flex-1">
            <ItemCard item={item} onPress={() => {}} />
          </View>
        )}
        contentContainerClassName="pb-32 px-5"
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <View>
            <View className="flex flex-row justify-between w-full my-4">
              <View className="flex-start">
                <Text className="font-bold text-primary">DELIVER TO</Text>
                <TouchableOpacity className="flex flex-row items-center gap-x-1 mt-0.5">
                  <Text className="font-quicksand-medium text-dark-100">
                    Kathmandu
                  </Text>
                  <Image
                    source={images.arrowDown}
                    className="size-3"
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>
              <View className="flex flex-row items-center gap-4">
                <TouchableOpacity>
                  <Image
                    source={icons.bell}
                    tintColor="#000000"
                    className="size-7"
                    resizeMode="contain"
                  />
                </TouchableOpacity>
                <TouchableOpacity>
                  <Image
                    source={icons.bag}
                    tintColor="#000000"
                    className="size-7"
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>
            </View>

            <Search />

            <View className="my-5">
              <View className="flex flex-row items-center justify-between">
                <Text className="text-xl font-quicksand-bold text-dark-100">
                  Categories
                </Text>
                <TouchableOpacity>
                  <Text className="text-base font-quicksand-bold text-primary">
                    See all
                  </Text>
                </TouchableOpacity>
              </View>
              <FlatList
                data={CATEGORIES_FILTER}
                renderItem={({ item }) => (
                  <CategoryCard item={item} onPress={() => {}} />
                )}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerClassName="flex gap-5 mt-5"
              />
            </View>

            <View className="flex flex-row items-center justify-between">
              <Text className="text-xl font-quicksand-bold text-dark-100">
                Popular Items
              </Text>
              <TouchableOpacity>
                <Text className="text-base font-quicksand-bold text-primary">
                  See all
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
