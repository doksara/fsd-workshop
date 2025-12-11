type CategoryColor = {
  border: string;
  bgFrom: string;
  bgTo: string;
  text: string;
  hoverBorder: string;
  hoverShadow: string;
  darkBgFrom: string;
  darkBgTo: string;
};

const categoryColors: Record<string, CategoryColor> = {
  // Electronics
  electronics: {
    border: "border-blue-300/30",
    bgFrom: "from-blue-50",
    bgTo: "to-blue-100/50",
    text: "text-blue-700",
    hoverBorder: "hover:border-blue-400/50",
    hoverShadow: "hover:shadow-blue-200/30",
    darkBgFrom: "dark:from-blue-950/30",
    darkBgTo: "dark:to-blue-900/40",
  },
  // Clothing
  clothing: {
    border: "border-pink-300/30",
    bgFrom: "from-pink-50",
    bgTo: "to-pink-100/50",
    text: "text-pink-700",
    hoverBorder: "hover:border-pink-400/50",
    hoverShadow: "hover:shadow-pink-200/30",
    darkBgFrom: "dark:from-pink-950/30",
    darkBgTo: "dark:to-pink-900/40",
  },
  // Shoes
  shoes: {
    border: "border-purple-300/30",
    bgFrom: "from-purple-50",
    bgTo: "to-purple-100/50",
    text: "text-purple-700",
    hoverBorder: "hover:border-purple-400/50",
    hoverShadow: "hover:shadow-purple-200/30",
    darkBgFrom: "dark:from-purple-950/30",
    darkBgTo: "dark:to-purple-900/40",
  },
  // Accessories
  accessories: {
    border: "border-amber-300/30",
    bgFrom: "from-amber-50",
    bgTo: "to-amber-100/50",
    text: "text-amber-700",
    hoverBorder: "hover:border-amber-400/50",
    hoverShadow: "hover:shadow-amber-200/30",
    darkBgFrom: "dark:from-amber-950/30",
    darkBgTo: "dark:to-amber-900/40",
  },
  // Sports
  sports: {
    border: "border-green-300/30",
    bgFrom: "from-green-50",
    bgTo: "to-green-100/50",
    text: "text-green-700",
    hoverBorder: "hover:border-green-400/50",
    hoverShadow: "hover:shadow-green-200/30",
    darkBgFrom: "dark:from-green-950/30",
    darkBgTo: "dark:to-green-900/40",
  },
  // Home & Garden
  "home-garden": {
    border: "border-emerald-300/30",
    bgFrom: "from-emerald-50",
    bgTo: "to-emerald-100/50",
    text: "text-emerald-700",
    hoverBorder: "hover:border-emerald-400/50",
    hoverShadow: "hover:shadow-emerald-200/30",
    darkBgFrom: "dark:from-emerald-950/30",
    darkBgTo: "dark:to-emerald-900/40",
  },
  // Books
  books: {
    border: "border-indigo-300/30",
    bgFrom: "from-indigo-50",
    bgTo: "to-indigo-100/50",
    text: "text-indigo-700",
    hoverBorder: "hover:border-indigo-400/50",
    hoverShadow: "hover:shadow-indigo-200/30",
    darkBgFrom: "dark:from-indigo-950/30",
    darkBgTo: "dark:to-indigo-900/40",
  },
  // Toys
  toys: {
    border: "border-orange-300/30",
    bgFrom: "from-orange-50",
    bgTo: "to-orange-100/50",
    text: "text-orange-700",
    hoverBorder: "hover:border-orange-400/50",
    hoverShadow: "hover:shadow-orange-200/30",
    darkBgFrom: "dark:from-orange-950/30",
    darkBgTo: "dark:to-orange-900/40",
  },
};

export function getCategoryColor(categoryName: string): CategoryColor {
  // Try to match by slug (normalized name)
  const normalizedName = categoryName.toLowerCase().replace(/\s+/g, "-");

  // Check exact match first
  if (categoryColors[normalizedName]) {
    return categoryColors[normalizedName];
  }

  // Check partial matches for common category names
  const categoryKeys = Object.keys(categoryColors);
  for (const key of categoryKeys) {
    if (
      normalizedName.includes(key) ||
      key.includes(normalizedName.split("-")[0])
    ) {
      return categoryColors[key];
    }
  }

  // Use hash-based color assignment for unknown categories
  return getColorByHash(categoryName);
}

function getColorByHash(name: string): CategoryColor {
  // Simple hash function to consistently assign colors
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + (hash * 31 - hash);
  }

  // Color palette for hash-based assignment
  const colorPalettes: CategoryColor[] = [
    {
      border: "border-cyan-300/30",
      bgFrom: "from-cyan-50",
      bgTo: "to-cyan-100/50",
      text: "text-cyan-700",
      hoverBorder: "hover:border-cyan-400/50",
      hoverShadow: "hover:shadow-cyan-200/30",
      darkBgFrom: "dark:from-cyan-950/30",
      darkBgTo: "dark:to-cyan-900/40",
    },
    {
      border: "border-rose-300/30",
      bgFrom: "from-rose-50",
      bgTo: "to-rose-100/50",
      text: "text-rose-700",
      hoverBorder: "hover:border-rose-400/50",
      hoverShadow: "hover:shadow-rose-200/30",
      darkBgFrom: "dark:from-rose-950/30",
      darkBgTo: "dark:to-rose-900/40",
    },
    {
      border: "border-violet-300/30",
      bgFrom: "from-violet-50",
      bgTo: "to-violet-100/50",
      text: "text-violet-700",
      hoverBorder: "hover:border-violet-400/50",
      hoverShadow: "hover:shadow-violet-200/30",
      darkBgFrom: "dark:from-violet-950/30",
      darkBgTo: "dark:to-violet-900/40",
    },
    {
      border: "border-teal-300/30",
      bgFrom: "from-teal-50",
      bgTo: "to-teal-100/50",
      text: "text-teal-700",
      hoverBorder: "hover:border-teal-400/50",
      hoverShadow: "hover:shadow-teal-200/30",
      darkBgFrom: "dark:from-teal-950/30",
      darkBgTo: "dark:to-teal-900/40",
    },
  ];

  const index = Math.abs(hash) % colorPalettes.length;
  return colorPalettes[index];
}
