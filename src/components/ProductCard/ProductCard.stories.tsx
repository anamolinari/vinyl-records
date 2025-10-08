import type { Meta, StoryObj } from "@storybook/react";
import { ProductCard } from "./ProductCard";
import { products } from "@/data/products";

const meta: Meta<typeof ProductCard> = {
  title: "Components/ProductCard",
  component: ProductCard,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ProductCard>;

export const Default: Story = {
  args: {
    product: products[0],
  },
};

export const MultipleCategories: Story = {
  args: {
    product: products[6], // The Cure
  },
};
