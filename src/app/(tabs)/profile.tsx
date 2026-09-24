import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { images } from "../../../constants";
import icons from "../../../constants/icons";

const profileLinks = [
  { label: "My orders", icon: images.bag },
  { label: "Wishlist", icon: icons.heart },
  { label: "Saved addresses", icon: images.location },
  { label: "Payment methods", icon: images.wallet },
  { label: "Notifications", icon: icons.bell },
  { label: "Help & support", icon: images.phone },
  { label: "Settings", icon: images.pencil },
];

export default function Profile() {
  return (
    <SafeAreaView className="flex-1 bg-amber-50">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="px-5 pb-32"
      >
        <View className="mb-7 mt-4 flex-row items-center justify-between">
          <View>
            <Text className="mt-1 text-2xl font-quicksand-bold text-dark-100">
              Profile
            </Text>
          </View>
          <Pressable className="size-11 items-center justify-center rounded-full bg-white">
            <Image
              source={images.pencil}
              className="size-5"
              tintColor="#FE8C00"
            />
          </Pressable>
        </View>

        <View className="items-center rounded-3xl bg-dark-100 px-5 pb-6 pt-7">
          <View className="size-24 overflow-hidden rounded-full border-4 border-white">
            <Image
              source={images.avatar}
              className="size-full"
              resizeMode="cover"
            />
          </View>
          <Text className="mt-3 text-2xl font-quicksand-bold text-white">
            Rohan Shrestha
          </Text>
          <Text className="mt-1 font-quicksand-medium text-orange-100">
            rohanxtha2060@email.com
          </Text>
          <View className="mt-5 flex-row rounded-2xl bg-white/15 px-5 py-3">
            <View className="items-center px-4">
              <Text className="text-lg font-quicksand-bold text-white">12</Text>
              <Text className="text-xs font-quicksand-medium text-orange-100">
                Orders
              </Text>
            </View>
            <View className="w-px bg-white/30" />
            <View className="items-center px-4">
              <Text className="text-lg font-quicksand-bold text-white">
                4.9
              </Text>
              <Text className="text-xs font-quicksand-medium text-orange-100">
                Rating
              </Text>
            </View>
            <View className="w-px bg-white/30" />
            <View className="items-center px-4">
              <Text className="text-lg font-quicksand-bold text-white">2</Text>
              <Text className="text-xs font-quicksand-medium text-orange-100">
                Rewards
              </Text>
            </View>
          </View>
        </View>

        <Text className="mb-3 mt-7 text-xl font-quicksand-bold text-dark-100">
          Account
        </Text>
        <View className="rounded-2xl bg-white px-4">
          {profileLinks.map((link, index) => (
            <Pressable
              key={link.label}
              className={`flex-row items-center py-4 ${index < profileLinks.length - 1 ? "border-b border-gray-100" : ""}`}
            >
              <View className="size-10 items-center justify-center rounded-full bg-orange-50">
                <Image
                  source={link.icon}
                  className="size-5"
                  tintColor="#FE8C00"
                />
              </View>
              <Text className="ml-3 flex-1 font-quicksand-bold text-dark-100">
                {link.label}
              </Text>
              <Image
                source={images.rightArrow}
                className="size-4"
                tintColor="#878787"
              />
            </Pressable>
          ))}
        </View>

        <Pressable className="mt-5 h-14 flex-row items-center justify-center rounded-full border border-primary bg-primary">
          <Image
            source={images.logout}
            className="mr-2 size-5"
            tintColor="#ffffff"
          />
          <Text className="text-lg font-quicksand-bold text-white-100">Log out</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
