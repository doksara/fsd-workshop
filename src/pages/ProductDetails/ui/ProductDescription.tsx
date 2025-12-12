interface ProductDescriptionProps {
  description: string;
}

export function ProductDescription({ description }: ProductDescriptionProps) {
  return (
    <div>
      <h3 className="mb-2 font-semibold text-gray-900 text-lg">Description</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}
