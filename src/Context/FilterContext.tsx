import { useState, createContext } from "react";
import type { Filter, FilterContextType } from "../types/index";

export const FilterContext = createContext<FilterContextType>({
   filter: "all",
   setFilter: () => {},
});

export const FilterProvider(({ children }: { children: React.ReactNode }) {
   const [filter, setFilter] = useState<Filter>("all");

   return (
      <FilterContext.Provider value={{ filter, setFilter }}>
         {children}
      </FilterContext.Provider>
   );
});
