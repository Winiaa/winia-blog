import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function ArticleSection() {
  return (
    <section className="px-6 md:px-20 py-12">

      {/* Section heading */}
      <h2 className="text-3xl font-bold mb-6">
        Latest articles
      </h2>

      {/* Search and category container */}
      <div className="bg-stone-100 rounded-lg p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        {/* Desktop categories */}
        <div className="hidden md:flex items-center gap-4">

          <button className="bg-stone-200 rounded-lg px-4 py-2">
            Highlight
          </button>

          <button className="px-4 py-2">Cat</button>
          <button className="px-4 py-2">Inspiration</button>
          <button className="px-4 py-2">General</button>

        </div>

        {/* Search input */}
        <div className="relative w-full md:w-64">

          <Input
            placeholder="Search"
            className="bg-white pr-10"
          />

          <Search
            size={20}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          />

        </div>

        {/* Mobile categories */}
        <div className="md:hidden">

          <p className="text-gray-600 mb-2">
            Category
          </p>

          <Select defaultValue="highlight">

            <SelectTrigger className="w-full bg-white">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="highlight">Highlight</SelectItem>
              <SelectItem value="cat">Cat</SelectItem>
              <SelectItem value="inspiration">Inspiration</SelectItem>
              <SelectItem value="general">General</SelectItem>
            </SelectContent>

          </Select>

        </div>

      </div>

    </section>
  );
}

export default ArticleSection;