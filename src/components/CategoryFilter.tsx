import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView } from "react-native";
import { CATEGORIES_FILTER } from "../../constants";
import { CategoryCard } from "./CategoryCard";

const CategoryFilter = () => {
    const params = useLocalSearchParams<{ filter?: string }>();
    const [selectedCategory, setSelectedCategory] = useState(
        params.filter || "Burger",
    );

    const handleCategory = (category: string) => {
        setSelectedCategory(category);
        router.setParams({ filter: category });
    };

    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="my-4"
            contentContainerStyle={{ gap: 20 }}
        >
            {CATEGORIES_FILTER.map((item, index) => (
                <CategoryCard
                    key={index}
                    item={item}
                    selectedCategory={selectedCategory}
                    onPress={() => handleCategory(item.name)}
                />
            ))}
        </ScrollView>
    );
};

export default CategoryFilter;
