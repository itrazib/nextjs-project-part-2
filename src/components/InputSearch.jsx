"use client";
import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

const InputSearch = () => {
    const router = useRouter()
    const searchParams = useSearchParams();

  const handleSearch = (e) => {
    e.preventDefault();
    const form = e.target;
    const search = form.search.value;
   

    const newParams = new URLSearchParams(searchParams.toString())
    newParams.set("search",search)
    router.push(`?${newParams.toString()}`)
    console.log(search);
  };
  return (
    <form
      onSubmit={handleSearch}
      className="flex items-center gap-2 bg-white border rounded-full px-4 py-2 shadow-sm w-full max-w-md"
    >
      <Search size={18} className="text-gray-400" />

      <input
        type="text"
        placeholder="Search reviews..."
        name="search"
        className="flex-1 outline-none text-sm  text-gray-700"
      />

      <button
        type="submit"
        className="bg-orange-500 hover:bg-orange-600 text-blsck text-sm font-medium px-5 py-2 rounded-full transition"
      >
        Search
      </button>
    </form>
  );
};

export default InputSearch;
