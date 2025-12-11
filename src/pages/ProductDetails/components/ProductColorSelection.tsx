interface ProductColorSelectionProps {
  colors: string[];
  selectedColor: string | null;
  onColorSelect: (color: string) => void;
}

export function ProductColorSelection({
  colors,
  selectedColor,
  onColorSelect,
}: ProductColorSelectionProps) {
  const getColorStyle = (color: string) => {
    const colorMap: Record<string, string> = {
      black: "#000",
      white: "#fff",
      silver: "#c0c0c0",
      blue: "#3b82f6",
      red: "#ef4444",
      yellow: "#eab308",
      pink: "#ec4899",
      purple: "#a855f7",
      "rose gold": "#e8b4a0",
      "multi-color":
        "linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4)",
    };
    return colorMap[color.toLowerCase()] || "#6b7280";
  };

  if (colors.length === 0) {
    return null;
  }

  return (
    <div>
      <h3 className="mb-3 font-semibold text-gray-900 text-lg">Color</h3>
      <div className="flex space-x-3">
        {colors.map((color) => (
          <button
            className={`h-10 w-10 rounded-full border-2 transition-all ${
              selectedColor === color
                ? "border-blue-500 ring-2 ring-blue-200"
                : "border-gray-300 hover:border-gray-400"
            }`}
            key={color}
            onClick={() => onColorSelect(color)}
            style={{
              backgroundColor:
                color.toLowerCase() === "multi-color"
                  ? "transparent"
                  : getColorStyle(color),
            }}
            title={color}
            type="button"
          >
            {color.toLowerCase() === "multi-color" && (
              <div
                className="h-full w-full rounded-full"
                style={{ background: getColorStyle(color) }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
