import { useSearchParams } from "react-router-dom";
import Search from "../components/Search";

const categories = [
  { label: "All Posts", value: "all" },
  { label: "Web Design", value: "web-design" },
  { label: "AI & ML", value: "ai_ml" },
  { label: "Databases", value: "databases" },
  { label: "Search Engines", value: "seo" },
  { label: "DevOps", value: "devops" },
];

const MainCategories = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentCat = searchParams.get("cat");

  const handleCategoryClick = (catValue) => {
    const params = Object.fromEntries(searchParams.entries());
    if (catValue === "all" || catValue === "general") {
      delete params.cat;
    } else {
      params.cat = catValue;
    }
    setSearchParams(params);
  };

  const [allPosts, ...otherCategories] = categories;

  const renderCategory = (c, extraClass = "") => {
    const isActive =
      c.value === "all"
        ? !currentCat || currentCat === "all" || currentCat === "general"
        : currentCat === c.value;

    return (
      <button
        key={c.value}
        type="button"
        onClick={() => handleCategoryClick(c.value)}
        className={`${
          isActive
            ? "bg-green-800 dark:bg-[#25382B] dark:border dark:border-[#7BC98C]/50 text-white shadow-sm"
            : "max-lg:bg-white/70 max-lg:dark:bg-[#222D25] hover:bg-green-50 dark:hover:bg-[#222D25] text-gray-800 dark:text-[#A5B0A7] dark:hover:text-[#E5E9E4]"
        } ${extraClass} flex items-center justify-center rounded-full px-1.5 sm:px-4 py-2 text-center text-xs min-[360px]:text-[13px] sm:text-sm lg:text-base leading-tight transition-colors font-medium cursor-pointer`}
      >
        {c.label}
      </button>
    );
  };

  return (
    // Phones/tablets: a 2-column grid. Row 1 is the long "All Posts" bar, row 2 holds the
    // stacked category matrix on the left and the search bar at the right-most side.
    // Large screens (lg+): the original single row.
    <div className="w-full bg-[#dee3e0] dark:bg-[#1B241E] border border-[#2f4b3a]/20 dark:border-[#35443A] rounded-2xl p-3 sm:p-4 shadow-lg grid grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-3 lg:flex lg:items-center lg:gap-8 transition-colors">
      {/* Categories */}
      <div className="contents lg:grid lg:flex-1 lg:grid-cols-6 lg:items-center">
        {renderCategory(allPosts, "col-span-2 w-full lg:col-span-1")}

        {/* Matrix of the remaining categories */}
        <div className="grid grid-cols-2 gap-2 lg:contents">
          {otherCategories.map((c) =>
            renderCategory(c, "min-w-0 break-words last:odd:col-span-2 lg:last:odd:col-span-1")
          )}
        </div>
      </div>

      {/* Divider (large screens only) */}
      <span className="hidden lg:block text-xl font-medium text-gray-400 dark:text-[#35443A]">|</span>

      {/* Search */}
      <div className="min-w-0 self-center lg:self-auto">
        <Search />
      </div>
    </div>
  );
};

export default MainCategories;
