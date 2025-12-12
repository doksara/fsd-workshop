export const Spinner = () => (
  <div className="flex min-w-0 flex-1 items-center justify-center">
    <div className="text-center">
      <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
      <p className="mt-3 text-gray-600 text-sm">Loading ...</p>
    </div>
  </div>
);
