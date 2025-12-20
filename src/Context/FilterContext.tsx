import { useState, createContext } from "react";
import type { Filter, FilterContextType } from "../types/index";
import type { ReactNode } from "react";

/*Filter Cintext*/
export const FilterContext = createContext<FilterContextType>({
   filter: "all",
   setFilter: () => {},
});

/* Filter Provider*/
export const FilterProvider: React.FC<{ children: ReactNode }> = ({
   children,
}) => {
   const [filter, setFilter] = useState<Filter>("all");

   return (
      <FilterContext.Provider value={{ filter, setFilter }}>
         {children}
      </FilterContext.Provider>
   );
};
