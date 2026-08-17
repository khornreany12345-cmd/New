// Small reusable spinner shown while a page "loads" data.
// Since this project uses local data, there's no real network delay —
// but pages simulate a brief loading state (see NewsDetail.jsx) to keep
// the UX close to what a real, API-backed news site would feel like.
function Loading() {
  return (
    <div className="flex flex-col items-center justify-center py-24">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-red-600" />
      <p className="mt-4 text-sm font-medium text-gray-500">Loading news…</p>
    </div>
  );
}

export default Loading;
